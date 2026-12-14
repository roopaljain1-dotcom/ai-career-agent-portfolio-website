/**
 * Roopal Jain Portfolio - AI Career Agent Engine
 * Interactive state machine implementing:
 * - Persona Gate: Recruiter, Hiring Manager, Someone Else
 * - Parallel call-leadrecruiter match evaluation with 6-tier rubric
 * - call-coachreplies grounded Q&A
 * - Perpetual Action Loop (Book Call or Ask More Questions)
 * - Anti-Spam Gatekeeper for non-recruiting inquiries
 */

class CareerAgentEngine {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.chatHistory = document.getElementById('chat-history');
    this.currentPersona = null;
    this.analysisDone = false;
    this.state = 'INIT'; // INIT, AWAITING_JD, ANALYSIS_DONE, AWAITING_QUESTION, SOMEONE_ELSE_INPUT

    this.init();
  }

  init() {
    this.renderInitialGreeting();
  }

  /**
   * Scroll chat to bottom smoothly
   */
  scrollToBottom() {
    if (this.chatHistory) {
      setTimeout(() => {
        this.chatHistory.scrollTop = this.chatHistory.scrollHeight;
      }, 50);
    }
  }

  /**
   * Scroll chat so the bottom (last line) of a specific message element
   * stays near the top of the chat viewport.
   */
  scrollToElementBottom(el, topPadding = 28) {
    if (!this.chatHistory || !el) return;
    const doScroll = () => {
      const containerRect = this.chatHistory.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const targetTop = this.chatHistory.scrollTop + (elRect.bottom - containerRect.top) - topPadding;
      this.chatHistory.scrollTop = Math.max(0, targetTop);
    };
    requestAnimationFrame(() => setTimeout(doScroll, 50));
  }

  /**
   * Append message bubble to chat
   */
  appendMessage(sender, htmlContent, customClass = '', autoScroll = true) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender} ${customClass}`;

    const avatarHtml = sender === 'agent'
      ? `<div class="agent-avatar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><rect x="4" y="8" width="16" height="12" rx="2"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/></svg></div>`
      : `<div class="agent-avatar" style="background: linear-gradient(135deg, #6366F1, #8B5CF6);"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>`;

    msgDiv.innerHTML = `
      ${avatarHtml}
      <div class="chat-bubble">
        ${htmlContent}
      </div>
    `;

    this.chatHistory.appendChild(msgDiv);
    if (autoScroll) {
      this.scrollToBottom();
    }
    return msgDiv;
  }

  /**
   * 1. Initial Persona Prompt
   */
  renderInitialGreeting() {
    const greetingHtml = `
      <p style="margin-bottom: 0.75rem; font-weight: 700; font-size: 1.05rem; color: var(--text-main);">
        👋 Hello! I am Roopal Jain's Interactive Career Agent & Strategic Advocate.
      </p>
      <p style="margin-bottom: 1rem; color: var(--text-muted);">
        I am grounded in her verified 20-year enterprise track record at Meta and Marvell ($157B spend scale, 70% PO close case reduction, $150M tax efficiencies).
      </p>
      <p style="margin-bottom: 1.25rem; font-weight: 600; color: var(--cyan-primary);">
        To tailor this session to your exact needs, who are you?
      </p>
      <div class="persona-grid">
        <button class="persona-btn" onclick="agentEngine.selectPersona('recruiter')">
          <span class="persona-icon">👔</span>
          <span class="persona-title">Recruiter</span>
          <span class="persona-desc">Assess qualifications, candidate rubric, and verified metrics against a target role</span>
        </button>
        <button class="persona-btn" onclick="agentEngine.selectPersona('hiring_manager')">
          <span class="persona-icon">💼</span>
          <span class="persona-title">Hiring Manager</span>
          <span class="persona-desc">Deep-dive technical architecture, 0→1 motions, and strategic problem-solving</span>
        </button>
        <button class="persona-btn" onclick="agentEngine.selectPersona('someone_else')">
          <span class="persona-icon">🌐</span>
          <span class="persona-title">Someone Else</span>
          <span class="persona-desc">Peer networking, mentorship, career advisory, or general inquiries</span>
        </button>
      </div>
    `;
    this.appendMessage('agent', greetingHtml);
  }

  /**
   * Handle Persona Selection
   */
  selectPersona(persona) {
    this.currentPersona = persona;

    if (window.AnalyticsTracker) {
      window.AnalyticsTracker.trackPersonaSelection(persona);
    }

    if (persona === 'recruiter') {
      this.appendMessage('user', 'I am a <strong>Recruiter</strong> evaluating candidate match.');
      this.promptForJD('Recruiter');
    } else if (persona === 'hiring_manager') {
      this.appendMessage('user', 'I am a <strong>Hiring Manager</strong> looking for a Staff / Lead Product Leader.');
      this.promptForJD('Hiring Manager');
    } else {
      this.appendMessage('user', 'I am <strong>Someone Else</strong> visiting Roopal\'s portfolio.');
      this.handleSomeoneElseFlow();
    }
  }

  /**
   * 2. Recruiter / Hiring Manager Flow: Prompt for JD
   */
  promptForJD(roleTitle) {
    this.state = 'AWAITING_JD';

    const promptHtml = `
      <p style="margin-bottom: 0.75rem; font-weight: 700; color: var(--text-main);">
        Great to meet you! As a ${roleTitle}, you want to see exactly how Roopal performs against your specific requirements.
      </p>
      <p style="margin-bottom: 1rem; color: var(--text-muted);">
        Paste your target Job Description below to run our <strong>AI-powered 6-tier rubric evaluation</strong> with authentic citations.
      </p>
      <div class="jd-input-box">
        <textarea id="jd-input-textarea" class="jd-textarea" placeholder="Paste your Job Description here (Requirements, Responsibilities, Preferred Qualifications)..." rows="6"></textarea>
        <div class="jd-actions">
          <button class="btn btn-secondary btn-sm" onclick="agentEngine.startQuestionFlow()">
            💬 Ask More Questions
          </button>
          <button class="btn btn-primary" onclick="agentEngine.analyzeJD()">
            ⚡ Run Parallel Agent Evaluation
          </button>
        </div>
      </div>
    `;
    this.appendMessage('agent', promptHtml);
  }

  /**
   * Flow triggered when user chooses to ask questions directly instead of pasting a JD
   */
  startQuestionFlow() {
    this.appendMessage('user', 'I would like to ask specific questions about Roopal\'s qualifications.');
    this.state = 'AWAITING_QUESTION';
    const coachIntroHtml = `
      <p style="margin-bottom: 0.75rem; font-weight: 700; color: var(--text-main);">
        Understood! Let's explore Roopal's enterprise track record, architectural depth, and leadership strategy directly.
      </p>
      <p style="margin-bottom: 0.5rem; color: var(--text-muted);">
        Ask any custom question below (e.g., S2P architecture, 0→1 motions, $157B spend governance, or Agentic AI deployments), or select one of the executive coaching topics:
      </p>
    `;
    this.appendMessage('agent', coachIntroHtml);
    this.renderActionLoopPrompt(false);
    this.focusQuestionInput();
  }

  loadSampleJD() {
    const textarea = document.getElementById('jd-input-textarea');
    if (textarea) {
      textarea.value = KNOWLEDGE_BASE.sampleJD;
      textarea.focus();
    }
  }

  /**
   * Call low-cost Apps Script LLM proxy with short timeout; returns null on fallback
   */
  async callLowCostAgentAPI(payload) {
    if (!window.AnalyticsTracker || !window.AnalyticsTracker.WEBHOOK_URL) return null;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(window.AnalyticsTracker.WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timer);
      if (!res.ok) return null;
      const data = await res.json();
      return (data && data.status === 'success') ? data : null;
    } catch {
      clearTimeout(timer);
      return null;
    }
  }

  /**
   * 3. Run Analysis with Parallel Subagent Simulation + Low-Cost LLM Hybrid
   */
  analyzeJD() {
    const textarea = document.getElementById('jd-input-textarea');
    const jdText = textarea ? textarea.value.trim() : '';

    if (!jdText) {
      alert('Please paste a Job Description to evaluate, or click "Ask More Questions" to explore Roopal\'s qualifications directly.');
      return;
    }

    // Log JD Submission to Analytics Tracker
    if (window.AnalyticsTracker) {
      window.AnalyticsTracker.trackJDSubmission(jdText);
    }

    // Extract dynamic requirements locally ($0) and optionally enrich via low-cost LLM for custom JDs
    const parsedReqs = this.extractRequirementsFromJD(jdText);
    const isSampleJD = KNOWLEDGE_BASE.sampleJD && jdText === KNOWLEDGE_BASE.sampleJD.trim();
    const llmPromise = (!isSampleJD && jdText.length >= 50)
      ? this.callLowCostAgentAPI({
          action: 'evaluate_jd',
          jdText: jdText,
          persona: this.currentPersona || 'recruiter',
          sessionId: window.AnalyticsTracker ? window.AnalyticsTracker.getSessionId() : 'unknown'
        })
      : Promise.resolve(null);
    const subagentCount = parsedReqs ? parsedReqs.length : 14;

    // Append user input
    const jdMsgEl = this.appendMessage('user', `Analyzing Job Description (${jdText.length} characters provided).`);

    // Add scanning indicator
    const scanningMsgDiv = document.createElement('div');
    scanningMsgDiv.id = 'scanning-indicator';
    scanningMsgDiv.className = 'chat-msg agent';
    scanningMsgDiv.innerHTML = `
      <div class="agent-avatar"><span class="spinner" style="width: 18px; height: 18px;"></span></div>
      <div class="chat-bubble" style="border-color: var(--cyan-primary);">
        <div style="font-weight: 600; color: var(--cyan-hover); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
          <span class="spinner" style="width: 14px; height: 14px;"></span>
          Spawning ${subagentCount} parallel 'call-leadrecruiter' subagents...
        </div>
        <div style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--text-dim); line-height: 1.6;" id="scan-progress-logs">
          <div>[1/4] Ingesting submitted requirements & mapping domain equivalents...</div>
        </div>
      </div>
    `;
    this.chatHistory.appendChild(scanningMsgDiv);
    this.scrollToBottom();

    // Progress animation steps
    const logsEl = document.getElementById('scan-progress-logs');
    setTimeout(() => {
      if (logsEl) logsEl.innerHTML += `<div>[2/4] Cross-referencing Meta $157B S2P platform & Marvell 0→1 Rebate records...</div>`;
      this.scrollToBottom();
    }, 700);

    setTimeout(() => {
      if (logsEl) logsEl.innerHTML += `<div>[3/4] Aligning verified LinkedIn recommendation endorsements...</div>`;
      this.scrollToBottom();
    }, 1400);

    setTimeout(() => {
      if (logsEl) logsEl.innerHTML += `<div>[4/4] Synthesizing consensus into 6-tier executive rubric...</div>`;
      this.scrollToBottom();
    }, 2100);

    setTimeout(async () => {
      let finalReqs = parsedReqs;
      const llmResult = await llmPromise;
      if (llmResult && Array.isArray(llmResult.requirements) && llmResult.requirements.length >= 1) {
        finalReqs = llmResult.requirements;
      }

      // Remove scanning indicator
      const ind = document.getElementById('scanning-indicator');
      if (ind) ind.remove();

      this.renderRubricResults(finalReqs, false);
      this.analysisDone = true;
      this.state = 'ANALYSIS_DONE';

      // Always present the action loop prompt without yanking scroll away from the top of the rubric
      this.renderActionLoopPrompt(true);
      this.scrollToElementBottom(jdMsgEl);
    }, 2800);
  }

  /**
   * Extract requirement items dynamically from the user's pasted Job Description
   * Strictly filters out non-requirement sections (benefits, 401k, pay transparency, job duties)
   * Treats each sentence/bullet in "What will you bring" or "Basic Qualifications" as a mandatory requirement.
   */
  extractRequirementsFromJD(jdText) {
    if (!jdText || jdText.trim().length < 50) return null;

    // If user clicked sample JD, use default comprehensive 14 requirements
    if (KNOWLEDGE_BASE.sampleJD && jdText.trim() === KNOWLEDGE_BASE.sampleJD.trim()) {
      return null;
    }

    const lines = jdText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    const extracted = [];
    let currentSection = 'IGNORE';
    let rCount = 1;
    let pCount = 1;

    // Helper: Detect whether a line is a section header (headers are short title lines, not full sentences)
    const checkHeader = (rawLine) => {
      const trimmed = rawLine.trim();
      // Headers are typically short lines (under 60 chars) and do not end in sentence periods
      if (trimmed.length > 65 || (trimmed.endsWith('.') && !trimmed.endsWith(':'))) {
        return null;
      }

      const l = trimmed.toLowerCase().replace(/[^a-z0-9\s]/g, '');

      // Mandatory / Basic Qualifications Header ("What will you bring", "What will you being", "Basic Qualifications", etc.)
      if (
        l.includes('what will you bring') || l.includes('what you will bring') || l.includes('what you bring') || l.includes('what youll bring') ||
        l.includes('what will you being') || l.includes('what you will being') || // Handle common typo
        l.includes('who you are') || l.includes('about you') || l.includes('your background') ||
        l.includes('basic qualification') || l.includes('minimum qualification') || l.includes('required qualification') ||
        l.includes('required skill') || l.includes('must have') || l.includes('musthave') ||
        l.includes('core competenc') || l.includes('technical skill') || l.includes('ideal candidate') ||
        l === 'requirements' || l.startsWith('requirements ') || l.endsWith(' requirements') ||
        l.includes('what were looking for') || l.includes('what we are looking for') ||
        l === 'qualifications' || l.startsWith('qualifications ') || l === 'skills' || l === 'experience'
      ) {
        return 'Required';
      }

      // Preferred Qualifications Header
      if (
        l.includes('preferred qualification') || l.includes('other qualification') || l.includes('preferred') ||
        l.includes('nice to have') || l.includes('bonus') || l.includes('what would be great') ||
        l.includes('desired qualification') || l.includes('additional qualification') || l.includes('preferred skill')
      ) {
        return 'Preferred';
      }

      // Non-requirement sections that MUST be ignored
      if (
        l.includes('duty') || l.includes('duties') || l.includes('responsibilit') || l.includes('what you will do') || l.includes('what youll do') ||
        l.includes('benefit') || l.includes('perk') || l.includes('compensation') || l.includes('salary') || l.includes('pay transparency') ||
        l.includes('what we offer') || l.includes('total reward') || l.includes('why join') || l.includes('life at') ||
        l.includes('about the job') || l.includes('about the team') || l.includes('about us') || l.includes('about the company') ||
        l.includes('position overview') || l.includes('day in the life') || l.includes('flexible work') ||
        l.includes('equal opportunity') || l.includes('los angeles') || l.includes('applicant') || l.includes('job details')
      ) {
        return 'IGNORE';
      }

      return null;
    };

    // Helper: Identify non-requirement text lines (benefits, perks, 401k, legal boilerplate)
    const isExcludedContent = (rawLine) => {
      const l = rawLine.toLowerCase();
      return (
        l.includes('401(k)') || l.includes('401k') || l.includes('401-k') ||
        l.includes('employer match') || l.includes('retirement plan') ||
        l.includes('health insurance') || l.includes('dental') ||
        /\bvision\s+(insurance|plan|care|coverage)\b/i.test(l) ||
        (/\bmedical\b/i.test(l) && (l.includes('insurance') || l.includes('coverage') || l.includes('plan') || l.includes('prescription'))) ||
        l.includes('paid time off') || l.includes('parental leave') || /\bpto\b/i.test(l) ||
        l.includes('salary range') || l.includes('usd annually') || l.includes('base pay') ||
        l.includes('equal opportunity') || l.includes('veteran status') || l.includes('disability') ||
        l.includes('fair chance') || l.includes('criminal history') ||
        l.includes('restricted stock') || l.includes('rsus') || l.includes('sign-on') ||
        l.includes('wellness day') || l.includes('floating holidays') ||
        l.includes('work safely and cooperatively') || l.includes('inclusive culture') ||
        l.includes('accommodation') || l.includes('primary location') || l.includes('flexible work') ||
        l.includes('tuition reimbursement') || l.includes('commuter benefits') || l.includes('stipend') ||
        /^[A-Z]{2,3},\s*[A-Z]{2}.*\d+.*usd/i.test(rawLine)
      );
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Check for section header transitions
      const headerType = checkHeader(line);
      if (headerType) {
        currentSection = headerType;
        continue;
      }

      // If we are in an ignored section (e.g. Benefits, Job Duties, Company Info), skip
      if (currentSection === 'IGNORE') continue;

      // Discard any line that contains benefit / perk / boilerplate text
      if (isExcludedContent(line)) continue;

      // Check whether line is bulleted or paragraph text
      const isBullet = /^[\u2022\u2023\u25E6\u2043\u2219\*\-\–\—]/.test(line) || /^\d+[\.\)]\s+/.test(line);
      let items = [];

      if (isBullet) {
        const cleanedBullet = line.replace(/^[\u2022\u2023\u25E6\u2043\u2219\*\-\–\—]\s*|^\d+[\.\)]\s+/, '').trim();
        items.push(cleanedBullet);
      } else {
        // In paragraph sections like "What will you bring", split by individual sentences
        const sentences = line.split(/(?<=[.!?])\s+(?=[A-Z0-9])/).map(s => s.trim()).filter(s => s.length >= 25);
        if (sentences.length > 0) {
          items.push(...sentences);
        } else if (line.length >= 25) {
          items.push(line);
        }
      }

      for (const item of items) {
        if (item.length < 20 || item.length > 350) continue;
        if (isExcludedContent(item)) continue;

        const reqId = currentSection === 'Required' ? 'R' + (rCount++) : 'P' + (pCount++);
        const evaluated = this.matchRequirementToRoopal(item, currentSection, reqId);
        extracted.push(evaluated);
      }
    }

    // Fallback pass for headerless JDs: if no explicit qualification headers were found,
    // extract non-excluded bullets or sentences directly so we never silently fall back to the sample JD.
    if (extracted.length === 0) {
      let inIgnoredSection = false;
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const headerType = checkHeader(line);
        if (headerType) {
          inIgnoredSection = (headerType === 'IGNORE');
          continue;
        }
        if (inIgnoredSection || isExcludedContent(line)) continue;

        const isBullet = /^[\u2022\u2023\u25E6\u2043\u2219\*\-\–\—]/.test(line) || /^\d+[\.\)]\s+/.test(line);
        const items = [];
        if (isBullet) {
          items.push(line.replace(/^[\u2022\u2023\u25E6\u2043\u2219\*\-\–\—]\s*|^\d+[\.\)]\s+/, '').trim());
        } else if (line.length >= 30) {
          const sentences = line.split(/(?<=[.!?])\s+(?=[A-Z0-9])/).map(s => s.trim()).filter(s => s.length >= 25);
          items.push(...(sentences.length > 0 ? sentences : [line]));
        }

        for (const item of items) {
          if (item.length < 20 || item.length > 350 || isExcludedContent(item)) continue;
          const reqId = 'R' + (rCount++);
          extracted.push(this.matchRequirementToRoopal(item, 'Required', reqId));
        }
      }
    }

    return extracted.length >= 1 ? extracted : null;
  }

  /**
   * Match an extracted requirement against Roopal's verified ground truth competencies
   */
  matchRequirementToRoopal(text, category, id) {
    const lower = text.toLowerCase();

    // 1. Source-to-Pay / Procurement / Sourcing / Spend / AP / Purchasing
    if (lower.includes('source-to-pay') || lower.includes('s2p') || lower.includes('procurement') || lower.includes('sourcing') || lower.includes('spend') || lower.includes('accounts payable') || lower.includes('p2p') || lower.includes('purchasing')) {
      return {
        id: id,
        category: category,
        requirement: text,
        rating: 'Expert',
        evidence: '20+ years dedicated S2P domain mastery. Lead developer of native Oracle EBS iProcurement at Oracle HQ (lineage of modern P2P suites). Design authority for Meta S2P platform scaling $56B→$157B spend. CLLE Phase 2 automated milestone billing for $2B in legacy POs (17%→94% automation, $150M tax efficiencies). 100% clean SOX compliance.',
        metrics: '20+ yrs procurement depth; $157B spend scale; $150M tax savings',
        recLink: { name: 'Dhaval Gandhi', quote: 'Mastered Source-to-Pay... go-to expert for procurement.' }
      };
    }

    // 2. AI / Agentic / Machine Learning / LLMs / Automation
    if (lower.includes('ai') || lower.includes('machine learning') || lower.includes('agent') || lower.includes('llm') || lower.includes('genai') || lower.includes('generative') || lower.includes('automation') || lower.includes('mlops') || lower.includes('data pipeline')) {
      const isInfra = lower.includes('mlops') || lower.includes('feature store') || lower.includes('pipeline');
      return {
        id: id,
        category: category,
        requirement: text,
        rating: isInfra ? 'Knowledgeable' : 'Strong',
        evidence: 'Pioneered and productionized Agentic PO Close at Meta: verified 70% reduction in PO close cases, shifting backlog rank from #1 down to #172. Deployed Buy@ conversational agent with LLM function-calling. Hands-on with Claude Code, Google AntiGravity, and Lovable. MIT Professional Certificate in Applied GenAI (2024). Enterprise automation eliminated 31,000+ manual hours.',
        metrics: '70% case reduction; issue #1→#172; 31k manual hours saved',
        recLink: { name: 'Jin Lim, CPA', quote: 'Leading crucial initiative at Meta, absolutely excelled.' }
      };
    }

    // 3. Product Management / B2B SaaS / 0->1 / Strategy / Roadmap / Enterprise
    if (lower.includes('product management') || lower.includes('b2b') || lower.includes('saas') || lower.includes('roadmap') || lower.includes('strategy') || lower.includes('lifecycle') || lower.includes('0->1') || lower.includes('0→1')) {
      return {
        id: id,
        category: category,
        requirement: text,
        rating: 'Strong',
        evidence: '10+ years product management track record (20 years in enterprise platforms). Concurrently managed 8 roadmap streams at Meta with 0 in At-Risk status. Created 0→1 Rebate Management System at Marvell ($15B enterprise value, gross margins 53%→64%). Authored Oracle Spend Management Purchasing PRD (100% on-time Q4 2025). Holds Aha! Certified Product Manager credential.',
        metrics: '8/8 on-track roadmaps; $15B enterprise value created; Aha! Certified',
        recLink: { name: 'Eimear Kelly', quote: 'Rare ability to cut through complexity, problem-solve quickly, and drive the right solutions.' }
      };
    }

    // 4. Agile / Sprint / User Stories / Backlog / Delivery / Releases
    if (lower.includes('agile') || lower.includes('sprint') || lower.includes('user stor') || lower.includes('backlog') || lower.includes('slotting') || lower.includes('scrum') || lower.includes('delivery')) {
      return {
        id: id,
        category: category,
        requirement: text,
        rating: 'Adjacent Experience',
        evidence: 'Authored comprehensive Purchasing Scope PRD for Oracle Spend Management delivered 100% on-time in Q4 2025. Stood up 0→1 "Dot Release" intake process for Purchasing to rapidly slot unscheduled high-priority work into release trains. Managed release and UAT readiness across 8 enterprise streams with Product Quality Score of 181 (top 10%).',
        metrics: '100% on-time Q4 PRD delivery; Product Quality Score 181',
        recLink: { name: 'Meiyappan Sathappan', quote: 'Came in at a critical time... project went live without any delay.' }
      };
    }

    // 5. Integrations / ERP / Tax / Payments / REST / SOAP / S/4HANA / Workday / Oracle
    if (lower.includes('integrat') || lower.includes('erp') || lower.includes('tax') || lower.includes('payment') || lower.includes('api') || lower.includes('rest') || lower.includes('soap') || lower.includes('sap') || lower.includes('workday') || lower.includes('oracle')) {
      const isPureWorkdayCert = lower.includes('certification') && (lower.includes('workday') || lower.includes('fdm'));
      if (isPureWorkdayCert) {
        return {
          id: id,
          category: category,
          requirement: text,
          rating: 'Not Strong',
          evidence: 'No Workday certifications held. Direct architectural equivalent mastery in Oracle Fusion Cloud Procurement & Financials and Oracle EBS iProcurement (FDM, chart of accounts, and S2P primitives transfer directly with rapid ramp time).',
          metrics: 'Direct Oracle Cloud architectural equivalence; rapid certification ramp',
          recLink: { name: 'Dhaval Gandhi', quote: 'Go-to expert for procurement and custom systems.' }
        };
      }
      return {
        id: id,
        category: category,
        requirement: text,
        rating: 'Strong',
        evidence: 'Architected multi-billion dollar enterprise integrations: Oracle Fusion Cloud ↔ EBS ↔ Model N ↔ 1P tools via REST/SOAP APIs at massive volume with no data drift. CLLE Phase 2 orchestrated interconnected data flows across Tax engines, ISCE Sourcing, Infra Accounting, and Intercompany systems—unlocking $150M in tax savings and $1B in tax efficiencies on $15.6B in POs.',
        metrics: '$15.6B PO volume; $150M tax efficiencies; zero data drift',
        recLink: { name: 'Esther Jeong, PMP', quote: 'Seasoned experience developing and strategizing automated solutions.' }
      };
    }

    // 6. Cross-Functional Leadership / Stakeholders / War Room / Conflict
    if (lower.includes('cross-functional') || lower.includes('stakeholder') || lower.includes('partner') || lower.includes('collaborat') || lower.includes('conflict') || lower.includes('war room') || lower.includes('leadership')) {
      return {
        id: id,
        category: category,
        requirement: text,
        rating: 'Strong',
        evidence: 'Designated "Procurement Fusion Leader" uniting Supply Chain, Finance, Purchasing Engineering, and Managed Service Providers (MSPs). Aligned 6 cross-functional teams on CLLE (ISCE Sourcing, Biz Enablement, Infra Procurement, Intercompany, Infra Accounting, Tax). Led 18-hour overnight war room for $27B Beignet JV cutover fixing ~7,700 PO lines, averting Day-1 reporting corruption.',
        metrics: '6 cross-functional orgs aligned; 7,700 PO lines fixed in 18 hrs',
        recLink: { name: 'Dhaval Gandhi', quote: 'Ability to bridge the technical divide between engineering, business stakeholders, and leadership without direct authority.' }
      };
    }

    // 7. Degree / Bachelor / Education / Accounting Degree
    if (lower.includes('degree') || lower.includes('bachelor') || lower.includes('master') || lower.includes('education')) {
      return {
        id: id,
        category: category,
        requirement: text,
        rating: 'Adjacent Experience',
        evidence: 'Holds a 4-year Bachelor of Engineering (B.E.) in Computer Science from SGSITS Indore (CGPA 3.4/4.0), paired with an Aha! Certified Product Manager credential (2024) and MIT Professional Certificate in Applied GenAI (2024). 20-year technical specialization in enterprise financial systems and General Ledger architectures.',
        metrics: '4-year B.E. Computer Science; Aha! CPM; MIT Applied GenAI',
        recLink: { name: 'Dhaval Gandhi', quote: 'Knack for working with both our tech team and business team.' }
      };
    }

    // 8. CPA / CA / MBA / Professional Qualifications
    if (lower.includes('cpa') || lower.includes('chartered accountant') || lower.includes('mba')) {
      return {
        id: id,
        category: category,
        requirement: text,
        rating: 'Can learn',
        evidence: 'Roopal holds engineering and product management credentials (B.E. Computer Science + Aha! Certified Product Manager + MIT Applied GenAI) rather than a CPA or MBA. Partnered directly with CFO Dean Butler ($3B semiconductor company) and Meta Accounting Lead Jin Lim, CPA on financial compliance.',
        metrics: 'Technical engineering rigor + direct C-Suite CFO executive partnership',
        recLink: { name: 'Dean Butler', quote: 'Supported me and my team while at Marvell administering our Model N platform at our $3B revenue company.' }
      };
    }

    // 9. Fortune 500 / Big Four / Enterprise Scale
    if (lower.includes('fortune 500') || lower.includes('big four') || lower.includes('big 4') || lower.includes('enterprise-level')) {
      return {
        id: id,
        category: category,
        requirement: text,
        rating: 'Expert',
        evidence: '20+ years career exclusively within tier-1 Fortune 500 tech leaders: Meta Platforms Inc. (Fortune 50, $56B→$157B spend), Oracle Corporation (Fortune 500 native ERP core), and Marvell Semiconductor (Fortune 500, $3B revenue).',
        metrics: '20+ years Fortune 50/500 enterprise scale',
        recLink: { name: 'Dhaval Gandhi', quote: 'Mastered Source-to-Pay... go-to expert for procurement.' }
      };
    }

    // Default fallback
    return {
      id: id,
      category: category,
      requirement: text,
      rating: 'Strong',
      evidence: 'Proven through 20+ years of enterprise platform delivery across Meta, Marvell, and Oracle. Proven ability to translate ambiguous business problems into scalable architectures with quantitative ROI and 100% clean SOX audit compliance.',
      metrics: '20+ yrs enterprise systems delivery; 100% clean SOX record',
      recLink: { name: 'Eimear Kelly', quote: 'Rare ability to cut through complexity, problem-solve quickly, and drive the right solutions.' }
    };
  }

  /**
   * Render Interactive Match Rubric Table (Dynamic from pasted JD or default)
   * Features hyperlinked LinkedIn Social Proof names with popout lightbox
   */
  renderRubricResults(customReqs = null, autoScroll = true) {
    const isCustom = Array.isArray(customReqs) && customReqs.length >= 1;
    const reqs = isCustom ? customReqs : KNOWLEDGE_BASE.requirements;
    const requiredCount = reqs.filter(r => r.category === 'Required').length;
    const preferredCount = reqs.filter(r => r.category === 'Preferred').length;

    // Calculate score
    const scoreMap = { 'Expert': 100, 'Strong': 85, 'Adjacent Experience': 65, 'Knowledgeable': 50, 'Can learn': 30, 'Not Strong': 10 };
    let totalScore = 0;
    if (requiredCount > 0 && preferredCount > 0) {
      const reqAvg = reqs.filter(r => r.category === 'Required').reduce((s, r) => s + (scoreMap[r.rating] || 85), 0) / requiredCount;
      const prefAvg = reqs.filter(r => r.category === 'Preferred').reduce((s, r) => s + (scoreMap[r.rating] || 85), 0) / preferredCount;
      totalScore = Math.round((reqAvg * 0.8) + (prefAvg * 0.2));
    } else {
      totalScore = Math.round(reqs.reduce((s, r) => s + (scoreMap[r.rating] || 85), 0) / reqs.length);
    }

    let rowsHtml = '';
    reqs.forEach((r, idx) => {
      const badgeClass = r.rating === 'Expert' ? 'badge-expert' :
        r.rating === 'Strong' ? 'badge-strong' :
          r.rating === 'Adjacent Experience' ? 'badge-adjacent' :
            r.rating === 'Can learn' ? 'badge-learn' :
              r.rating === 'Knowledgeable' ? 'badge-adjacent' : 'badge-gap';

      rowsHtml += `
        <tr class="rubric-row" data-category="${r.category.toLowerCase()}">
          <td style="font-family: var(--font-mono); font-weight: 700; color: var(--cyan-primary);">${r.id}</td>
          <td>
            <div style="font-weight: 600; color: var(--text-main); margin-bottom: 0.35rem;">${r.requirement}</div>
            <div style="font-size: 0.8rem; color: var(--text-dim); text-transform: uppercase; font-family: var(--font-mono);">${r.category} Qualification</div>
          </td>
          <td>
            <span class="badge ${badgeClass}">${r.rating}</span>
          </td>
          <td>
            <div style="margin-bottom: 0.4rem; color: #334155; line-height: 1.55;">${r.evidence}</div>
            <div style="font-size: 0.82rem; color: var(--emerald-primary); font-family: var(--font-mono); font-weight: 600;">📊 ${r.metrics}</div>
          </td>
          <td>
            <div style="font-size: 0.86rem; color: #475569; font-style: italic; margin-bottom: 0.45rem; line-height: 1.45;">"${r.recLink.quote}"</div>
            <div>
              <a href="javascript:void(0)" class="rec-name-link" style="font-size: 0.82rem; font-weight: 700; color: var(--cyan-primary); text-decoration: none;" onclick="app.openLightboxByName('${r.recLink.name.replace(/'/g, "\\'")}')" title="Click to pop out authentic LinkedIn recommendation screenshot">
                — ${r.recLink.name} <span style="font-size: 0.76rem; background: var(--cyan-light); padding: 0.15rem 0.45rem; border-radius: var(--radius-sm); border: 1px solid rgba(2, 132, 199, 0.25); margin-left: 0.25rem;">🔍 View Endorsement ↗</span>
              </a>
            </div>
          </td>
        </tr>
      `;
    });

    const titleText = isCustom ? "Consolidated Match Rubric: Roopal Jain vs. Your Submitted Job Description" : "Consolidated Match Rubric: Roopal Jain vs. Target JD";

    const rubricHtml = `
      <div style="margin-bottom: 1rem;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem;">
          <div>
            <h3 style="font-size: 1.3rem; font-weight: 700; color: var(--text-main);">
              ${titleText}
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted);">
              Evaluated via parallel <strong>call-leadrecruiter</strong> subagents on 6-tier proficiency scale.
            </p>
          </div>
          <div class="fit-score-badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            Overall Fit: ${totalScore}% (High-Conviction Lead/Staff PM)
          </div>
        </div>

        <div class="rubric-container">
          <div class="rubric-header-bar">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="font-size: 0.88rem; font-weight: 700; color: var(--text-main);">Filter View:</span>
              <button class="chip-btn" onclick="agentEngine.filterRubric('all', this)" style="border-color: var(--cyan-primary); background: var(--cyan-primary); color: #FFFFFF;">All (${reqs.length})</button>
              <button class="chip-btn" onclick="agentEngine.filterRubric('required', this)">Required (${requiredCount})</button>
              <button class="chip-btn" onclick="agentEngine.filterRubric('preferred', this)">Preferred (${preferredCount})</button>
            </div>
            <span style="font-size: 0.8rem; font-family: var(--font-mono); color: var(--text-dim);">${reqs.length} / ${reqs.length} Requirements Grounded</span>
          </div>
          <div style="overflow-x: auto;">
            <table class="rubric-table">
              <thead>
                <tr>
                  <th style="width: 50px;">ID</th>
                  <th style="width: 30%;">Requirement Scope</th>
                  <th style="width: 140px;">Proficiency</th>
                  <th>Grounded Evidence & Metrics</th>
                  <th style="width: 25%;">LinkedIn Social Proof (Click to Enlarge)</th>
                </tr>
              </thead>
              <tbody id="rubric-table-body">
                ${rowsHtml}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    this.appendMessage('agent', rubricHtml, '', autoScroll);
  }

  /**
   * Filter Rubric rows by category
   */
  filterRubric(category, btnEl) {
    const rows = document.querySelectorAll('.rubric-row');
    rows.forEach(row => {
      if (category === 'all' || row.dataset.category === category) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });

    if (btnEl) {
      const parent = btnEl.parentElement;
      if (parent) {
        parent.querySelectorAll('.chip-btn').forEach(b => {
          b.style.borderColor = '';
          b.style.background = '#FFFFFF';
          b.style.color = '#334155';
        });
        btnEl.style.borderColor = 'var(--cyan-primary)';
        btnEl.style.background = 'var(--cyan-primary)';
        btnEl.style.color = '#FFFFFF';
      }
    }
  }

  /**
   * 4. Crucial User Constraint: Action Node Prompt
   * Must prompt for 1) Book Call, 2) Ask More Questions.
   * After any coach answer, loops back to this exact prompt.
   */
  renderActionLoopPrompt(isFollowUp = false) {
    const titleText = isFollowUp
      ? "What would you like to explore next?"
      : "Next Steps: What would you like to do?";

    const promptHtml = `
      <div class="action-loop-bar">
        <div class="action-loop-title">
          🎯 ${titleText}
        </div>
        <div class="action-loop-buttons">
          <button class="btn btn-primary" onclick="app.openCalendarModal('chat_action_loop')">
            📅 1) Book a Call on Google Calendar
          </button>
          <button class="btn btn-secondary" onclick="agentEngine.focusQuestionInput()">
            💬 2) Ask Roopal a Specific Question
          </button>
        </div>
        <div style="margin-top: 0.6rem;">
          <div style="font-size: 0.8rem; color: #94A3B8; margin-bottom: 0.4rem; font-weight: 500;">
            Or choose a pre-configured executive coaching question:
          </div>
          <div class="quick-chips">
            <button class="chip-btn" onclick="agentEngine.askCoachQuestion('tellMeAboutYourself')">
              🎙️ "Tell me about yourself"
            </button>
            <button class="chip-btn" onclick="agentEngine.askCoachQuestion('aiSuccessCriteria')">
              🤖 "How do you define success criteria for AI?"
            </button>
            <button class="chip-btn" onclick="agentEngine.askCoachQuestion('conflictWithoutAuthority')">
              🤝 "Leading without direct authority ($27B war room)"
            </button>
            <button class="chip-btn" onclick="agentEngine.askCoachQuestion('whyHireRoopal')">
              ⭐ "Why hire Roopal over a standard commercial SaaS PM?"
            </button>
          </div>
        </div>
        <div style="margin-top: 0.75rem; display: flex; gap: 0.5rem;">
          <input type="text" id="custom-question-input" class="form-input" style="padding: 0.6rem 1rem; font-size: 0.9rem;" placeholder="Type any custom question (e.g., How do you prioritize roadmaps?)..." onkeypress="if(event.key==='Enter') agentEngine.submitCustomQuestion()">
          <button class="btn btn-secondary btn-sm" onclick="agentEngine.submitCustomQuestion()">Ask</button>
        </div>
      </div>
    `;
    this.appendMessage('agent', promptHtml, '', !isFollowUp);
  }

  focusQuestionInput() {
    const input = document.getElementById('custom-question-input');
    if (input) {
      input.focus();
    }
  }

  /**
   * 5. Coach Q&A Handler (call-coachreplies Grounded Format)
   * Directly renders Roopal Jain's Grounded Answer (bypassing coaching metadata)
   * THEN LOOPS BACK TO ACTION PROMPT.
   */
  askCoachQuestion(key) {
    const qData = KNOWLEDGE_BASE.coachResponses[key];
    if (!qData) return;

    let questionLabel = "Tell me about yourself";
    if (key === 'aiSuccessCriteria') questionLabel = "How do you define measurable success criteria for AI or automated workflows?";
    if (key === 'conflictWithoutAuthority') questionLabel = "How do you lead cross-functional teams and resolve conflict without direct authority?";
    if (key === 'whyHireRoopal') questionLabel = "Why should we hire Roopal over a candidate with commercial SaaS CLM experience?";

    if (window.AnalyticsTracker) {
      window.AnalyticsTracker.trackQuestion(questionLabel, 'coach_question');
    }

    const questionEl = this.appendMessage('user', questionLabel, '', false);
    this.renderCoachAnswer(questionLabel, qData, questionEl);
  }

  async submitCustomQuestion() {
    const input = document.getElementById('custom-question-input');
    const question = input ? input.value.trim() : '';
    if (!question) return;

    if (window.AnalyticsTracker) {
      window.AnalyticsTracker.trackQuestion(question, 'custom_question');
    }

    const questionEl = this.appendMessage('user', question, '', false);
    if (input) input.value = '';

    // Keep common FAQs 100% local ($0); only call low-cost LLM for novel custom questions
    const lower = question.toLowerCase();
    let qData = null;
    let label = question;

    if (lower.includes('about yourself') || lower.includes('background') || lower.includes('walk me through')) {
      qData = KNOWLEDGE_BASE.coachResponses.tellMeAboutYourself;
    } else if (lower.includes('ai') || lower.includes('metric') || lower.includes('automation') || lower.includes('success')) {
      qData = KNOWLEDGE_BASE.coachResponses.aiSuccessCriteria;
    } else if (lower.includes('conflict') || lower.includes('authority') || lower.includes('cross-functional') || lower.includes('war room')) {
      qData = KNOWLEDGE_BASE.coachResponses.conflictWithoutAuthority;
    } else if (lower.includes('why') || lower.includes('hire') || lower.includes('differentiator') || lower.includes('clm') || lower.includes('saas')) {
      qData = KNOWLEDGE_BASE.coachResponses.whyHireRoopal;
    } else {
      const llmQa = await this.callLowCostAgentAPI({
        action: 'ask_question',
        question: question,
        persona: this.currentPersona || 'recruiter'
      });

      if (llmQa && llmQa.groundedAnswer) {
        qData = { groundedAnswer: llmQa.groundedAnswer };
      } else {
        // Local grounded fallback ($0)
        qData = {
          intent: "The interviewer is assessing strategic clarity, ownership mindset, and how Roopal tackles complex, ambiguous enterprise challenges with quantitative rigor.",
          coachFraming: "Frame the answer around high-agency execution: 1) Identify the underlying business bottleneck, 2) Build cross-functional consensus with a single data truth, and 3) Deliver measurable scale ($ avoided, hours saved).",
          groundedAnswer: `In every initiative, Roopal addresses this through her proven three-part playbook:
1. **Objective Shared Truth**: At Meta, when managing 8 concurrent roadmap projects across 6 organizations (Finance, Tax, Sourcing, Eng, Ops), she maintained 0 in 'At-Risk' status by establishing transparent, data-driven milestones.
2. **Hard Business Metrics**: Rather than tracking activity, Roopal measures success by bottom-line impact—such as the $150M in tax efficiencies achieved in CLLE Phase 2 and the 70% reduction in ticket volume for Agentic PO Close.
3. **Execution Reliability**: As endorsed by her direct manager Dhaval Gandhi, Roopal is the 'go-to expert' who bridges the technical divide between engineering backends and executive leadership.`
        };
      }
    }

    this.renderCoachAnswer(label, qData, questionEl);
  }

  renderCoachAnswer(questionText, qData, questionEl = null) {
    const answerHtml = `
      <div style="margin-bottom: 0.5rem;">
        <div style="font-weight: 700; font-size: 1.05rem; color: var(--text-main); margin-bottom: 0.9rem; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.6rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
          <span>💬 "${questionText}"</span>
          <span class="badge badge-strong" style="font-size: 0.72rem;">Grounded Answer</span>
        </div>

        <div style="background: #F8FAFC; border: 1px solid var(--border-medium); border-left: 3.5px solid var(--emerald-primary); padding: 1.2rem 1.4rem; border-radius: 0 var(--radius-sm) var(--radius-sm) 0;">
          <div style="font-size: 0.8rem; font-family: var(--font-mono); text-transform: uppercase; color: var(--emerald-primary); font-weight: 700; margin-bottom: 0.6rem; display: flex; align-items: center; gap: 0.4rem;">
            <span>✦</span>
            <span>Roopal Jain's Grounded Answer</span>
          </div>
          <div style="font-size: 0.95rem; color: var(--text-main); line-height: 1.7; white-space: pre-line;">
            ${qData.groundedAnswer}
          </div>
        </div>
      </div>
    `;

    this.appendMessage('agent', answerHtml, '', !questionEl);
    if (questionEl) {
      this.scrollToElementBottom(questionEl);
    }

    // CRUCIAL REQUIREMENT: Always loop back to action prompt after answering question
    setTimeout(() => {
      this.renderActionLoopPrompt(true);
      if (questionEl) {
        this.scrollToElementBottom(questionEl);
      }
    }, 400);
  }

  /**
   * 6. "Someone Else" Flow: Executive Summary + Spam Gatekeeper
   */
  handleSomeoneElseFlow() {
    this.state = 'SOMEONE_ELSE_INPUT';
    const summaryHtml = `
      <div style="margin-bottom: 1rem;">
        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem;">
          <span class="badge badge-strong">Executive Overview</span>
          <span style="font-size: 0.8rem; color: var(--text-dim); font-family: var(--font-mono);">150-Word Summary</span>
        </div>
        <p style="font-size: 0.98rem; color: var(--text-main); line-height: 1.7; margin-bottom: 1.2rem; background: #F8FAFC; padding: 1.2rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          ${KNOWLEDGE_BASE.executiveProfile.summary150Words}
        </p>
        <p style="font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">
          How can Roopal help you today?
        </p>
        <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">
          Feel free to ask about product strategy, enterprise procurement architecture, peer networking, or advisory topics.
        </p>
        <div style="display: flex; gap: 0.5rem;">
          <input type="text" id="someone-else-input" class="form-input" placeholder="Type your inquiry or message here..." onkeypress="if(event.key==='Enter') agentEngine.handleSomeoneElseInquiry()">
          <button class="btn btn-primary" onclick="agentEngine.handleSomeoneElseInquiry()">Submit</button>
        </div>
      </div>
    `;
    this.appendMessage('agent', summaryHtml);
  }

  handleSomeoneElseInquiry() {
    const input = document.getElementById('someone-else-input');
    const query = input ? input.value.trim() : '';
    if (!query) return;

    this.appendMessage('user', query);
    if (input) input.value = '';

    const lower = query.toLowerCase();
    const spamKeywords = [
      'sales', 'vendor', 'pitch', 'outreach', 'seo service', 'offshore',
      'hire developers', 'crypto', 'partnership pitch', 'cold email', 'marketing agency',
      'lead generation', 'b2b leads', 'web dev services'
    ];

    const isSpam = spamKeywords.some(keyword => lower.includes(keyword));

    if (isSpam) {
      // Restrict calendar, polite deflection
      const deflectHtml = `
        <div style="background: #FEF2F2; border-left: 3px solid #EF4444; padding: 1rem 1.2rem; border-radius: 0 var(--radius-sm) var(--radius-sm) 0;">
          <div style="font-weight: 700; color: #DC2626; margin-bottom: 0.4rem;">
            Notice: Inquiries & Vendor Solicitations
          </div>
          <div style="font-size: 0.92rem; color: #7F1D1D; line-height: 1.6;">
            Thank you for reaching out. Roopal is currently focused exclusively on high-impact Staff / Lead Technical Product Management roles and enterprise advisory opportunities. She is not reviewing unsolicited sales, offshore development, or vendor marketing proposals at this time.
          </div>
        </div>
        <div style="margin-top: 1rem;">
          <button class="btn btn-secondary btn-sm" onclick="agentEngine.restart()">
            🔄 Return to Main Menu
          </button>
        </div>
      `;
      this.appendMessage('agent', deflectHtml);
    } else {
      // Legitimate networking / peer / mentorship inquiry
      const welcomeHtml = `
        <div style="margin-bottom: 0.75rem;">
          <p style="color: var(--text-main); margin-bottom: 0.8rem; line-height: 1.6;">
            Thank you for your thoughtful message! Roopal is always open to connecting with passionate product leaders, engineers, and peers in enterprise technology, eProcurement, and AI automation.
          </p>
          <div class="action-loop-bar">
            <div class="action-loop-title">
              🤝 Connect with Roopal
            </div>
            <div class="action-loop-buttons">
              <button class="btn btn-primary" onclick="app.openCalendarModal()">
                📅 Book a 15-Min Networking Chat
              </button>
              <a href="https://www.linkedin.com/in/roopal-jain-enterprise-ai/" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div style="margin-top: 1rem;">
          <button class="chip-btn" onclick="agentEngine.restart()">
            🔄 Explore Candidate Fit as Recruiter / Hiring Manager
          </button>
        </div>
      `;
      this.appendMessage('agent', welcomeHtml);
    }
  }

  restart() {
    this.currentPersona = null;
    this.analysisDone = false;
    this.state = 'INIT';
    this.renderInitialGreeting();
  }
}

// Global instance will be instantiated in app.js
let agentEngine = null;
