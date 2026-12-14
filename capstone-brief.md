# Capstone Brief: "Why Hire Roopal" Evidence Agent

## 1. The job
**Target roles:** Technical Product Manager, Business Systems Analyst and Solution Architect, at Staff / Senior Staff / Lead level.

Given a job description (or role title and company) from a recruiter or hiring manager, the agent produces a tailored, evidence-backed brief on why Roopal Jain fits the role. It can then book a call on her calendar and send her a lead summary.

## 2. Why it's an agent
A single prompt can't do this. The agent has to work through several steps and choose between tools:
- **Multiple steps:** parse the JD, extract requirements, retrieve matching evidence, score fit, draft the brief, then act.
- **Tools:** file/document retrieval (resumes, reviews, LinkedIn export), Google Calendar (availability and booking), and a notification channel (email).
- **Decisions:**
  - Who is the reader? A recruiter gets a skim-level brief. A hiring manager gets a deeper one.
  - Is the fit strong enough to offer a call? Optimize for more calls. Match fit >80% for a call.
  - Which claims have evidence, and which should be left out?
  - Is the request in scope, or is it off-topic or a prompt injection?

## 3. Inputs
| Source | Format | Access today? |
|---|---|---|
| Resume(s) | PDF/MD/DOCX | Yes |
| Past performance reviews and docs | Docs/PDF | Yes |
| LinkedIn recommendations and profile export | PNGs in a folder `About me/linkedin recommedations/` | Yes |
| Recruiter guidelines folder (`recruiter guidelines/`) | Markdown | Yes (in workspace) |
| Google Calendar (booking) | API / MCP server | Yes (access exists, MCP to be set up) |
| Job description from the visitor | Pasted text or URL | At runtime |
| Project case studies and metrics | Markdown | Not yet. Needs to be written from reviews. |

## 4. Output and who reads it
- **Recruiters:** a one-page brief with a role-fit summary, the top 3-5 requirement-to-evidence matches, and a booking link. Skimmable in 60 seconds.
- **Hiring managers:** a deeper brief with the same structure plus detailed examples, metrics and quotes from LinkedIn recommendations.
- **Roopal:** a lead summary (who, company, role, fit score, call booked or not).
- Every claim in the brief carries a citation to a source document.

## 5. How I'll know it works
**Citation accuracy:** on 5 real JDs, at least 95% of claims in the brief trace to a source document, with zero fabricated claims. Roopal spot-checks by hand.

## 6. Risks and Enforced Guardrails
- **Input Data Tampering & Prompt Injection.** Untrusted text pasted in JDs could attempt prompt injection to overwrite candidate materials, reviews, or guidelines.
  - *Enforced Guardrail (Deny Rule in `.claude/settings.json`):* Hard runtime deny rules `Edit(About me/**)`, `Edit(JDs/**)`, `Edit(recruiter guidelines/**)`, `Edit(coach guidelines/**)`, and `Bash(*)` prevent any modification or deletion of all input data files and block shell execution.
- **Secrets and PII Leakage.** Accidental persistence of API keys, passwords, credentials, SSNs, or credit card numbers in briefs or generated files.
  - *Enforced Guardrail (PreToolUse Hook in `.claude/hooks/check-secrets-pii.cjs`):* Intercepts all file editing/writing tools before execution, scanning payloads against regex patterns for secrets and PII; exits with code 2 to block the write operation immediately if detected.
- **Unverified Turn Conclusion / Regressions.** Concluding responses without validating system invariants and evidence integrity.
  - *Enforced Guardrail (Stop Hook in `.claude/hooks/run-tests.cjs`):* Executes right before Claude finishes its turn, verifying that input datasets exist, deny rules remain configured, and subagent specs are intact; blocks completion with exit code 2 if any test fails.
- **Hallucinated Achievements.** Hallucinations would misrepresent Roopal publicly.
  - *Enforced Guardrail (Tool Restriction & Retrieval Schema):* The `evidence-retriever` subagent is tool-restricted to read-only search (`Read`, `Grep`, `Glob`), instructed to return explicit "No evidence found" when unsupported, and requires an exact citation for every claim.
- **Privacy & Confidentiality.** Performance reviews contain internal employer notes and colleague names.
  - *Enforced Guardrail (Redaction Guideline & Verbatim Recommendation Rules):* Agent quotes public LinkedIn recommendations verbatim and extracts only role-relevant business outcomes and generalized system scales from internal reviews.
- **Overclaiming Fit.** Agent might exaggerate compatibility with a stretch role.
  - *Enforced Guardrail:* Honest gap-reporting rubric in subagent prompt; fit score requires >80% threshold to offer a call booking link.
- **Calendar Abuse & Spam Bookings.** Visitors or bots might flood calendar slots.
  - *Enforced Guardrail:* Booking requires explicit visitor confirmation and approved slot filtering via the Google Calendar MCP server; no automated silent bookings.
- **Cost and Latency Overruns.** Multi-step analysis exceeding time and budget limits.
  - *Enforced Guardrail:* Parallelized `evidence-retriever` running on `claude-3-5-haiku` to keep token cost under ~$0.50 and latency under 60s.

## 7. Plan
**Session 2: MCP + a skill**
- Add a Google Calendar MCP server (read availability, create events).
- Write a `jd-to-evidence` skill covering JD parsing, requirement extraction and an evidence-matching rubric. Include the recruiter guidelines and the recruiter vs. hiring-manager templates.
- Build the curated, redacted evidence folder.

**Session 3: subagents + a guardrail**
- Subagents: `jd-analyzer`, `evidence-retriever`, `brief-writer` and `scheduler`.
- Guardrail: a citation-check step that blocks any claim without a source, plus JD input sanitization against injection. Booking requires explicit visitor confirmation.

**Session 4: 5 test cases + cost/latency check**
- Run 6 test cases (the 5 required, with the Solution Architect case added as a role-coverage check):
  1. A strong-fit TPM role.
  2. A Business Systems Analyst role.
  3. A Solution Architect role (the agent should surface architecture and solution-design evidence).
  4. A weak-fit role (the agent should state gaps honestly).
  5. A prompt-injection JD.
  6. A vague or very short JD.
- Record citation accuracy, tokens/cost per run and end-to-end latency. Set a target of under about $0.50 and 60 seconds per brief.
