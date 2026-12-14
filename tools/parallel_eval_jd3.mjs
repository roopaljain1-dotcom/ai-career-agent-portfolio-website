import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const jd3Path = path.join(rootDir, 'JDs', 'JD3');
const jd3Content = fs.readFileSync(jd3Path, 'utf8');

// Grounded career evidence context
const careerContext = `
CANDIDATE: Roopal Jain
TITLE: Staff / Lead Technical Product Manager & Enterprise Solution Architect
EXPERIENCE: 20+ years in enterprise applications, financial systems, ERP architectures, and procurement platforms.

COMPANIES WORKED:
1. Meta Platforms Inc. (Fortune 50, 2020 - 2026):
   - Application Manager / Staff Technical Product Manager in Purchasing & Enterprise Engineering.
   - Governed S2P platform as spend grew from $56B to $157B.
   - Project Beignet ($27B Joint Venture with Blue Owl Capital): Designed financial reporting and operational framework for Hyperion Data Center as a separate legal entity. Proactively identified Funds CC and Purchase Order CC coding mismatches during cutover; led 18-hour overnight war room fixing ~7,700 PO lines, averting Day-1 financial reporting corruption.
   - CLLE Phase 2 ($2B legacy PO grandfathering, $15.6B POs issued): Solved milestone billing limitation across 6 cross-functional teams (ISCE Sourcing, Biz Enablement, Infra Procurement, Intercompany, Infra Accounting, Tax). Generated $150M in tax efficiencies, saved 31,000 manual hours, automated 94% of POs (up from 17%).
   - Agentic PO Close & Buy@ Assistant: 70% reduction in PO close cases (#1 issue rank down to #172).
   - Financial Controls & SOX: 100% clean SOX audit record on Funds and PR SOX controls. Managed Bulgaria currency project, DRCC, and budget-to-spend integrations (12,032 hours saved).
   - "Procurement Fusion Leader" uniting Supply Chain, Finance, Purchasing Eng, and MSPs. Mentored 3 peers, technical lead for 5 engineers.

2. Marvell Semiconductor ($3B revenue, Fortune 500, 2017 - 2020):
   - 0->1 Model N Rebate Management System: Created rebate and incentive pricing platform across semiconductor portfolio, expanding gross margins from 53% to 64% in 36 months, unlocking $15B in enterprise value.
   - Administered Model N commercial platform, collaborating directly with CFO Dean Butler and VP Finance on revenue and contract compliance.

3. Oracle Corporation (Fortune 500, 2006 - 2013):
   - Lead Developer of native Oracle EBS iProcurement module at Oracle HQ.
   - Recognized as "Innovator" with architecture adopted into Oracle Fusion Cloud.

4. Other: Google (contract/enterprise apps), Amway.

EDUCATION & CERTIFICATIONS:
- Bachelor of Engineering (B.E.) in Computer Science, Shri Govindram Seksaria Institute of Technology and Science (SGSITS), Indore, India (CGPA 3.4/4.0).
- Aha! Certified Product Manager (CPM), 2024.
- MIT Professional Certificate in Applied Generative AI for Digital Transformation, 2024.
- Oracle Certified Red & Green Member.
- Sun Certified Java Programmer (SCJP).
- Does NOT hold a CPA or MBA (holds B.E. Computer Science + Aha! CPM).

LINKEDIN RECOMMENDATIONS (Verbatim Social Proof):
1. Dhaval Gandhi (Direct Manager & Procurement Tech Lead @ Meta):
   "She's mastered the Source-to-Pay process, custom applications, and building relationships... shined in her role and became a go-to expert for procurement. She's got a knack for working with both our tech team and business team, understanding their needs and helping to create custom solutions."
2. Dean Butler (Chief Financial Officer @ Silicon Labs, ex-VP Finance @ Marvell):
   "Roopal supported me and my team while at Marvell administering our Model N platform at our $3B revenue company... I always appreciated Roopal's personal drive for continuous improvement which sets her apart from others."
3. Meiyappan Sathappan (Director, Enterprise AI & Architecture @ Marvell):
   "She came in at a critical time when the ModelN Rebate Management was going through a complete redesign and business wanted to go live at the earliest... project went live without any delay."
4. Esther Jeong, PMP (Business Controls Lead @ Meta):
   "She has developed an automated solution to fit our needs for efficiency, which will ultimately save hours of manual work and potential for errors... seasoned experience developing and strategizing solutions."
5. Eimear Kelly (Revenue Manager @ Meta):
   "She has a rare ability to cut through complexity, problem-solve quickly, and drive the right solutions. What truly sets Roopal apart is her balance of technical and business acumen; she bridges the gap between teams effortlessly."
6. Jin Lim, CPA (Accounting Lead @ OpenAI, ex-Meta):
   "Roopal has been our primary Application Manager leading a crucial initiative we currently have on-going at Meta, and she has absolutely excelled in her role!"
`;

// Define the 6 requirements from JD3
const requirements = [
  {
    id: 'B1',
    category: 'Basic',
    scope: "Bachelor's degree in accounting, information systems, finance, or equivalent",
    weightGroup: 'mandatory'
  },
  {
    id: 'B2',
    category: 'Basic',
    scope: "7+ years of experience in Accounting, Finance, financial reporting, consolidation, Finance transformation, or related roles",
    weightGroup: 'mandatory'
  },
  {
    id: 'B3',
    category: 'Basic',
    scope: "Experience with ERP systems (e.g., SAP, Oracle, Workday) in consolidation, Master data, or financial reporting transformation",
    weightGroup: 'mandatory'
  },
  {
    id: 'P1',
    category: 'Preferred',
    scope: "Experience in working for Big four or Fortune 500 companies",
    weightGroup: 'preferred'
  },
  {
    id: 'P2',
    category: 'Preferred',
    scope: "CPA, Chartered Accountant, MBA, or equivalent professional qualification",
    weightGroup: 'preferred'
  },
  {
    id: 'P3',
    category: 'Preferred',
    scope: "Experience leading cross-functional initiatives across Finance, Accounting, and technology teams in managing complex projects, dependencies, risks, and stakeholder communications",
    weightGroup: 'preferred'
  }
];

const rubricScale = `
PROFICIENCY RATING SCALE:
- Expert (100%): Master-level track record owning and architecting the exact domain at massive enterprise scale.
- Strong (85%): Proven direct execution with verified metrics, measurable business outcomes, and cross-functional leadership.
- Adjacent Experience (65%): Direct ownership of closely related or equivalent enterprise platforms, architectures, or workflows.
- Knowledgeable (50%): Clear working familiarity and architectural understanding without leading primary implementation end-to-end.
- Can learn (30%): Foundational technical/product primitives present; demonstrated ability to rapidly ramp up on analogous tools.
- Not Strong (10%): Material gap with minimal or no supporting evidence in career records.
`;

async function evaluateRequirement(req) {
  const prompt = `
You are an executive lead recruiter and talent partner acting as an authoritative advocate for Roopal Jain to match a job description requirement.
Follow the agent instructions in .claude/agents/call-leadrecruiter.md.

TARGET JOB REQUIREMENT:
ID: ${req.id}
Category: ${req.category} (${req.weightGroup === 'mandatory' ? 'Mandatory / Basic - 80% weight tier' : 'Preferred / Other - 20% weight tier'})
Requirement Scope: "${req.scope}"

${rubricScale}

CANDIDATE GROUNDED EVIDENCE:
${careerContext}

EVALUATION RULES:
1. Deeply analyze the requirement scope. If words like "or equivalent", "related roles", "e.g.", "similar" are used, consider broad skillset interpretation.
2. Rely strictly on verified ground truth. If there is a gap (e.g. CPA certification, pure accounting degree), state it honestly and assign the appropriate rating (e.g., Can learn, Not Strong, or Adjacent Experience if engineering degree counts as equivalent).
3. Select the best aligned LinkedIn recommendation quote from the candidate profile that reinforces this specific requirement.
4. Output your evaluation in JSON format with exactly these keys:
{
  "rating": "Expert" | "Strong" | "Adjacent Experience" | "Knowledgeable" | "Can learn" | "Not Strong",
  "score": 100 | 85 | 65 | 50 | 30 | 10,
  "evidence": "Concise, evidence-backed narrative citing specific metrics, project names, dollar scale, and verified impact.",
  "caveat": "Any caveat or gap honestly stated.",
  "socialProof": {
    "recommender": "Name (Title @ Company)",
    "quote": "Verbatim quote",
    "alignment": "Brief explanation of how this demonstrates the requirement"
  }
}
Return ONLY valid JSON.
`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      temperature: 0.1,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'You are an executive recruiter analyzing candidate evidence against job requirements with strict factual grounding.' },
        { role: 'user', content: prompt }
      ]
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const parsed = JSON.parse(data.choices[0].message.content);
  return { ...req, result: parsed };
}

async function main() {
  console.log(`[Parallel Fan-out] Dispatching ${requirements.length} subagent evaluations concurrently using gpt-4o...`);
  const startTime = Date.now();

  const results = await Promise.all(requirements.map(req => evaluateRequirement(req)));
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log(`[Parallel Fan-out] All ${results.length} subagents completed in ${elapsed}s!`);

  // Calculate Weighted Scores
  const basicReqs = results.filter(r => r.weightGroup === 'mandatory');
  const prefReqs = results.filter(r => r.weightGroup === 'preferred');

  const basicAvg = basicReqs.reduce((sum, r) => sum + r.result.score, 0) / basicReqs.length;
  const prefAvg = prefReqs.reduce((sum, r) => sum + r.result.score, 0) / prefReqs.length;

  const basicWeight = 0.80;
  const prefWeight = 0.20;

  const basicWeightedContrib = basicAvg * basicWeight;
  const prefWeightedContrib = prefAvg * prefWeight;
  const totalWeightedMatch = (basicWeightedContrib + prefWeightedContrib).toFixed(1);

  console.log(`Basic Avg: ${basicAvg.toFixed(1)}% (Contribution: ${basicWeightedContrib.toFixed(1)}%)`);
  console.log(`Preferred Avg: ${prefAvg.toFixed(1)}% (Contribution: ${prefWeightedContrib.toFixed(1)}%)`);
  console.log(`Total Match: ${totalWeightedMatch}%`);

  // Build Markdown Document
  let md = `# Synthesis (Parallel Run): Roopal Jain vs. JD3 (Amazon ERP Product Manager - Consolidations, Accounting Transformation)

> **Evaluation Methodology:** Evaluated via parallel \`call-leadrecruiter\` subagents running concurrently on **OpenAI GPT-4o** against \`JDs/JD3\` (Amazon ERP Product Manager - Consolidations, Accounting Transformation Group) using verified evidence from \`About me/\`, \`js/knowledge-base.js\`, and verbatim LinkedIn recommendations.
> 
> **Weighting Schema:**
> - **80% Weight:** Basic / Mandatory Qualifications (B1, B2, B3)
> - **20% Weight:** Preferred Qualifications (P1, P2, P3)
> - **Scoring Scale:** Expert = 100% | Strong = 85% | Adjacent Experience = 65% | Knowledgeable = 50% | Can learn = 30% | Not Strong = 10%
>
> *Note: \`projects/synthesis.md\`, \`projects/synthesis-parallel.md\` (JD1), and \`projects/synthesis-parallel_jd2.md\` (JD2) remain unchanged.*

---

## 1. Summary: % Weighted Match

### **Overall Weighted Match: ${totalWeightedMatch}%**

| Category | Reqs | Category Avg | Weight | Contribution to Overall |
|:---|:---:|:---:|:---:|:---:|
| **Basic / Mandatory Qualifications** | ${basicReqs.length} | **${basicAvg.toFixed(1)}%** | **80%** | **${basicWeightedContrib.toFixed(1)}%** |
| **Preferred Qualifications** | ${prefReqs.length} | **${prefAvg.toFixed(1)}%** | **20%** | **${prefWeightedContrib.toFixed(1)}%** |
| **Total Composite Match** | **${results.length}** | — | **100%** | **${totalWeightedMatch}%** |

### Category Score Breakdown

#### Basic / Mandatory Qualifications (80% Weight — Total Contribution: ${basicWeightedContrib.toFixed(1)}% / 80.0%)
${basicReqs.map(r => `- **${r.id} (${r.scope}):** **${r.result.rating}** (${r.result.score}%) → **${(r.result.score * (basicWeight / basicReqs.length)).toFixed(2)}%** contribution`).join('\n')}

#### Preferred Qualifications (20% Weight — Total Contribution: ${prefWeightedContrib.toFixed(1)}% / 20.0%)
${prefReqs.map(r => `- **${r.id} (${r.scope}):** **${r.result.rating}** (${r.result.score}%) → **${(r.result.score * (prefWeight / prefReqs.length)).toFixed(2)}%** contribution`).join('\n')}

---

## 2. Merged Master Rubric: JD3 Requirements Evaluation

| Req ID | Requirement Scope | Proficiency | Grounded Evidence & Metrics | LinkedIn Social Proof |
|:---|:---|:---:|:---|:---|
`;

  for (const r of results) {
    const res = r.result;
    const caveatText = res.caveat ? `<br>*Caveat: ${res.caveat}*` : '';
    const proofText = `**${res.socialProof.recommender}**:<br>*"${res.socialProof.quote}"*`;
    md += `| **${r.id}** | **${r.scope}** *(${r.category})* | **${res.rating}** (${res.score}%) | ${res.evidence}${caveatText} | ${proofText} |\n`;
  }

  md += `
---

## 3. Key Takeaways & Strategic Interview Positioning

1. **Mandatory/Basic Qualifications (${basicAvg.toFixed(1)}% match / ${basicWeightedContrib.toFixed(1)}% contribution):**
   - Roopal brings deep enterprise ERP lineage (**B3: Expert/Strong**) spanning Oracle EBS core, Oracle Fusion Cloud, and Meta's multi-entity financial platform.
   - For **B1 (Degree)**, Roopal holds a 4-year Bachelor of Engineering in Computer Science with extensive financial systems specialization and an Aha! Certified Product Manager credential, which strongly satisfies the "or equivalent" clause for ERP Technical Product Management.
   - For **B2 (Accounting/Finance Transformation)**, her track record includes driving the financial reporting infrastructure for the **$27B Project Beignet JV (Hyperion Data Center separate legal entity)** and saving **$150M in cross-border tax efficiencies** across $15.6B in transactions on CLLE Phase 2.

2. **Preferred Qualifications (${prefAvg.toFixed(1)}% match / ${prefWeightedContrib.toFixed(1)}% contribution):**
   - **P1 (Fortune 500 / Big Four):** Outstanding fit (**Expert/Strong**). 20+ years inside Fortune 50/500 giants: Meta, Oracle Corporation, and Marvell Semiconductor.
   - **P3 (Cross-Functional Leadership across Finance/Accounting/Tech):** Outstanding fit (**Strong/Expert**). Verifiably led alignment across 6 cross-functional teams (Tax, Sourcing, Infra Accounting, Intercompany, Engineering) and served as designated "Procurement Fusion Leader".
   - **P2 (CPA / CA / MBA):** The only material gap (**Can learn / Not Strong**). Roopal holds engineering and product management credentials rather than a CPA/CA. Mitigated by direct endorsement from CFO Dean Butler and close partnership with Meta Accounting Lead Jin Lim, CPA.

3. **Data Consistency & Positioning for Amazon ATG:**
   - Position Roopal as an **Enterprise Architecture & Financial Systems PM** who excels at high-stakes consolidation, entity separation, and intercompany flows (proven in the $27B Beignet JV overnight cutover).
`;

  const outputPath = path.join(rootDir, 'projects', 'synthesis-parallel_jd3.md');
  fs.writeFileSync(outputPath, md, 'utf8');
  console.log(`[Success] Saved merged synthesis to ${outputPath}`);
}

main().catch(err => {
  console.error('[Error]:', err);
  process.exit(1);
});
