/**
 * Google Apps Script: Roopal Jain Portfolio Backend
 * Features:
 * 1. Interaction & Conversion Tracking (Google Sheets)
 * 2. Raw JD Archival (Google Sheets / Drive)
 * 3. Low-Cost Live LLM Agent (Gemini Flash-Lite Free Tier primary, or OpenAI gpt-4.1-nano fallback)
 *    with input/output token caps and ScriptCache JD/Q&A caching.
 *
 * Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script
 * 2. Replace all code in Code.gs with this file
 * 3. Go to Project Settings (gear icon) -> Script Properties -> Add Property:
 *    Key: GEMINI_API_KEY  Value: AIza...  (Recommended: $0 Free Tier via Google AI Studio)
 *    (Optional override: GEMINI_MODEL = gemini-2.5-flash-lite)
 *    (Or Key: OPENAI_API_KEY Value: sk-...  and optional OPENAI_MODEL = gpt-4.1-nano)
 * 4. Click 'Deploy' -> 'Manage Deployments' -> Edit (pencil) -> Version: New version -> Deploy.
 */

function doPost(e) {
  try {
    const rawData = e.postData ? e.postData.contents : "{}";
    const data = JSON.parse(rawData);

    // If request is for live LLM JD evaluation (with caching + token caps)
    if (data.action === "evaluate_jd" && data.jdText) {
      const evaluationResult = callLLMEvaluation(data.jdText);
      
      // Also log the JD submission to Google Sheet
      logEventToSheet({
        eventType: "LLM_JD_EVALUATED",
        persona: data.persona || "recruiter",
        sessionId: data.sessionId || "unknown",
        bookedCallClicked: data.bookedCallClicked || false,
        jdLength: data.jdText.length,
        jdText: data.jdText,
        extractedCount: evaluationResult.requirements ? evaluationResult.requirements.length : 0,
        timestamp: new Date().toISOString()
      });

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        ...evaluationResult
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // Low-cost Q&A for novel custom recruiter/hiring-manager questions
    if (data.action === "ask_question" && data.question) {
      const qaResult = callLLMQuestion(data.question, data.persona || "recruiter");
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        ...qaResult
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // Default: Analytics event logging
    logEventToSheet(data);

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Event logged successfully"
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const action = e && e.parameter ? e.parameter.action : "";
  if (action === "dashboard") {
    return ContentService.createTextOutput(JSON.stringify(buildDashboardData()))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput(JSON.stringify({
    status: "active",
    service: "Roopal Jain Portfolio AI & Tracking Backend",
    timestamp: new Date().toISOString()
  })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Aggregate read-only product metrics from the Interactions sheet for dashboard.html
 */
function buildDashboardData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Interactions");
  if (!sheet) {
    return { status: "success", rows: [], totalRows: 0 };
  }

  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) {
    return { status: "success", rows: [], totalRows: 0 };
  }

  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const r = values[i];
    rows.push({
      timestamp: r[0] || "",
      sessionId: r[1] || "unknown",
      persona: r[2] || "unknown",
      eventType: r[3] || "EVENT",
      bookedCallClicked: String(r[4] || "").indexOf("YES") !== -1,
      questionOrAction: r[5] || "",
      jdLength: Number(r[6] || 0),
      jdText: r[7] || ""
    });
  }

  return {
    status: "success",
    totalRows: rows.length,
    rows: rows
  };
}

/**
 * Log event data to Google Sheet
 */
function logEventToSheet(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName("Interactions");
  
  if (!sheet) {
    sheet = ss.insertSheet("Interactions");
    sheet.appendRow([
      "Timestamp",
      "Session ID",
      "Persona",
      "Event Type",
      "Booked Call Clicked?",
      "Question / Action",
      "JD Length",
      "Raw JD Text"
    ]);
    sheet.getRange(1, 1, 1, 8).setFontWeight("bold").setBackground("#e6f4ea");
  }

  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.sessionId || "unknown",
    data.persona || "unknown",
    data.eventType || "EVENT",
    data.bookedCallClicked ? "YES (CONVERTED)" : "No",
    data.question || data.query || data.action || "",
    data.jdLength || (data.jdText ? data.jdText.length : 0),
    data.jdText || ""
  ]);
}

/**
 * Compute short MD5 cache key so repeated JDs/questions cost $0
 */
function buildCacheKey(prefix, text) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, String(text || "").trim());
  const hex = digest.map(b => ("0" + ((b < 0 ? b + 256 : b).toString(16))).slice(-2)).join("");
  return prefix + "_" + hex.slice(0, 24);
}

/**
 * Shared low-cost LLM caller: prefers Gemini Flash-Lite ($0 Free Tier) then OpenAI nano ($0.0006/brief)
 */
function invokeLowCostLLM(promptText, expectJson) {
  const scriptProperties = PropertiesService.getScriptProperties();
  const geminiKey = scriptProperties.getProperty("GEMINI_API_KEY");
  const openAiKey = scriptProperties.getProperty("OPENAI_API_KEY");

  if (geminiKey) {
    const geminiModel = scriptProperties.getProperty("GEMINI_MODEL") || "gemini-2.5-flash-lite";
    const url = "https://generativelanguage.googleapis.com/v1beta/models/" + geminiModel + ":generateContent?key=" + geminiKey;
    const payload = {
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens: 1200,
        ...(expectJson ? { responseMimeType: "application/json" } : {})
      }
    };

    const response = UrlFetchApp.fetch(url, {
      method: "post",
      headers: { "Content-Type": "application/json" },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    const resJson = JSON.parse(response.getContentText());
    if (resJson.candidates && resJson.candidates[0] && resJson.candidates[0].content) {
      const text = resJson.candidates[0].content.parts[0].text;
      return expectJson ? JSON.parse(text) : text;
    }
  }

  if (openAiKey) {
    const openAiModel = scriptProperties.getProperty("OPENAI_MODEL") || "gpt-4.1-nano";
    const payload = {
      model: openAiModel,
      temperature: 0.1,
      max_tokens: 1200,
      ...(expectJson ? { response_format: { type: "json_object" } } : {}),
      messages: [{ role: "user", content: promptText }]
    };

    const response = UrlFetchApp.fetch("https://api.openai.com/v1/chat/completions", {
      method: "post",
      headers: {
        "Authorization": "Bearer " + openAiKey,
        "Content-Type": "application/json"
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    const resJson = JSON.parse(response.getContentText());
    if (resJson.choices && resJson.choices[0]) {
      const text = resJson.choices[0].message.content;
      return expectJson ? JSON.parse(text) : text;
    }
  }

  throw new Error("No API key configured in Script Properties (add GEMINI_API_KEY or OPENAI_API_KEY).");
}

/**
 * Call low-cost LLM to parse JD and evaluate fit (cached + truncated to 7,000 chars)
 */
function callLLMEvaluation(jdText) {
  const cappedJd = String(jdText || "").slice(0, 7000);
  const cache = CacheService.getScriptCache();
  const cacheKey = buildCacheKey("jd", cappedJd);
  const cached = cache.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }

  const systemPrompt = `You are the lead recruiting evaluation agent for Roopal Jain, Staff Technical Product Manager & Enterprise Solution Architect.
Roopal's verified ground truth competencies:
- 20+ years in Enterprise Procurement & Source-to-Pay (S2P): native Oracle EBS iProcurement developer, Marvell procurement systems, Meta enterprise S2P platform ($157B spend scale).
- Agentic AI & Automation: Built & deployed production Agentic PO Close at Meta (70% case reduction, issue dropped #1 to #172, 31,000+ manual hours saved).
- 0→1 Turnaround: Marvell Rebate Management System (gross margins expanded from 53% to 64% across $3B revenue).
- Cross-functional Leadership: Aligned Tax, Sourcing, Eng, Finance, Ops on CLLE ($150M tax efficiencies). 18-hr war room resolving ~7,700 PO lines for $27B Beignet JV.
- Verified LinkedIn Recommenders: Dhaval Gandhi (Direct Manager @ Meta), Dean Butler (CFO @ Silicon Labs), Esther Jeong (Business Controls Lead @ Meta), Meiyappan Sathappan (Director @ Marvell), Jin Lim (OpenAI).

CRITICAL EXTRACTION RULES:
1. ONLY extract true qualifications, skills, and experience requirements.
2. If there is a section like "What will you bring" or "Basic Qualifications", treat each sentence or bullet as a mandatory requirement (category: "Required", id: "R1", "R2", ...).
3. If there is "Preferred Qualifications", categorize as "Preferred" (id: "P1", "P2", ...).
4. STRICTLY IGNORE AND EXCLUDE all benefits, perks, and compensation: 401(k), health/dental/vision insurance, paid time off (PTO), parental leave, salary ranges, base pay, and EEOC legal boilerplate. NEVER include these as requirements.
5. Rate Roopal against each requirement using the exact 6-tier rubric:
   - "Expert" (tier-expert)
   - "Strong" (tier-strong)
   - "Adjacent Experience" (tier-adjacent)
   - "Knowledgeable" (tier-knowledge)
   - "Can learn" (tier-learn)
   - "Not Strong" (tier-not-strong)
6. Cite authentic evidence and link to the most relevant LinkedIn recommender.

Output MUST be a valid JSON object with:
{
  "fitScore": number (e.g. 92),
  "summary": "Brief 2-sentence executive summary of fit",
  "requirements": [
    {
      "id": "R1",
      "category": "Required" or "Preferred",
      "requirement": "Clean text of requirement",
      "rating": "Strong",
      "ratingClass": "tier-strong",
      "evidence": "Concrete evidence from Roopal's career",
      "metrics": "Key metric (e.g. $157B spend, 70% case reduction)",
      "recLink": { "name": "Dhaval Gandhi", "quote": "..." }
    }
  ]
}`;

  const parsed = invokeLowCostLLM(systemPrompt + "\n\nTarget Job Description:\n" + cappedJd, true);
  cache.put(cacheKey, JSON.stringify(parsed), 21600); // Cache 6 hours
  return parsed;
}

/**
 * Low-cost grounded Q&A for custom recruiter/hiring-manager questions (cached + capped)
 */
function callLLMQuestion(question, persona) {
  const cappedQ = String(question || "").slice(0, 800);
  const cache = CacheService.getScriptCache();
  const cacheKey = buildCacheKey("qa_" + persona, cappedQ);
  const cached = cache.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }

  const prompt = `You are Roopal Jain's concise Career Agent answering a ${persona} question.
Use ONLY these verified facts (never invent metrics or claims):
- 20+ years in Enterprise S2P, Finance Systems, Oracle Fusion Cloud & EBS iProcurement.
- Meta: Owned S2P as spend grew $56B to $157B; CLLE Phase 2 automated milestone billing for $2B legacy POs (17% to 94%), $150M tax efficiencies across $15.6B spend, 100% clean SOX; Agentic PO Close cut cases by 70% (#1 to #172) saving 31,000+ manual hours; led 18-hr war room fixing ~7,700 PO lines for $27B Beignet JV.
- Marvell: 0->1 Rebate Management System (Model N) across $3B revenue, expanding gross margins 53% to 64% ($15B enterprise value); Cavium M&A integration (+20% CSAT).
- Recommenders: Dhaval Gandhi, Dean Butler, Esther Jeong, Meiyappan Sathappan, Jin Lim, Eimear Kelly.

Question: ${cappedQ}

Reply in 3-5 concise, metric-first sentences.`;

  const answer = invokeLowCostLLM(prompt, false);
  const result = { groundedAnswer: String(answer || "").trim() };
  cache.put(cacheKey, JSON.stringify(result), 21600);
  return result;
}
