# Synthesis (Parallel Run): Roopal Jain vs. JD2 (Workday Principal PM, Spend Management)

> **Method note:** Three `call-leadrecruiter` subagents ran **in true parallel** (fan-out via Hermes delegation), each covering a slice of JD2's 11 requirements:
> - Subagent A → **B1, B2, B3** (basic qualifications)
> - Subagent B → **O1, O2, O3, O4** (other qualifications, first half)
> - Subagent C → **O5, O6, O7, O8** (other qualifications, second half)
>
> Each subagent followed the `call-leadrecruiter` agent spec in `.claude/agents/call-leadrecruiter.md` (6-tier rubric, 3-part output), reading `About me/` directly and reusing verbatim recommendation quotes already transcribed in `projects/synthesis-parallel.md`.
>
> **Model caveat:** The user requested model=sonnet for this run. The Hermes delegation runtime does not expose per-call model pinning — children inherit the parent's model (Claude Opus 4.7) and the subagent's YAML `model: sonnet` directive only applies when invoked via the Claude Code sub-agent system, not here. Methodology (independent per-requirement eval, same rubric, same evidence corpus) is identical to the Sonnet run; the scoring may differ marginally from a true Sonnet run.
>
> `projects/synthesis.md` is unchanged. `projects/synthesis-parallel.md` (JD1) is unchanged.

*Scale: Expert > Strong > Adjacent Experience > Knowledgeable > Can learn > Not Strong.*

---

## Merged Master Rubric

### Basic Qualifications (Mandatory)

| ID | Requirement (JD2) | Rating | Evidence & Metrics (source: `About me/`) | Aligned LinkedIn Recommendation |
|:---|:---|:---:|:---|:---|
| **B1** | 10+ yrs product management shipping enterprise B2B/SaaS products | **Strong** | Resume opens: *"Strategic builder with 10+ years of track record… total 20 years"* across Meta, Marvell, Google, Amway, Oracle. At Meta (2020–2026) owned S2P architecture as spend scaled **$56B → $157B**; authored Oracle Spend Management PRD; ran 8 roadmap projects in Sep '25 with 0 at-risk. At Marvell: 0→1 Rebate Management System → **$15B enterprise value**. At Oracle (2006–2013): lead developer of **native Oracle EBS iProcurement**, recognized as "Innovator" for capabilities adopted into Oracle Fusion Cloud roadmap. Holds Aha! Certified PM credential. *Caveat: titles have been Applications Manager / BSA / Lead Developer rather than literal "Product Manager"; most products are internal enterprise platforms vs. commercial multi-tenant SaaS.* | **Eimear Kelly** (Revenue Manager, Meta): *"she has a rare ability to cut through complexity, problem-solve quickly, and drive the right solutions. What truly sets Roopal apart is her balance of technical and business acumen; she bridges the gap between teams effortlessly."* |
| **B2** | 5+ yrs ERP implementation expertise in Source-to-Pay (Procurement, Sourcing, Supplier Mgmt, AP, Expenses), with AI-transformation vision | **Expert** | ~20 years dedicated S2P: wrote **native Oracle EBS iProcurement** (the lineage behind modern Workday/SAP/Coupa P2P). At Meta: owned Oracle Fusion P2P, custom 1P tools, external web apps, and AI agent frameworks. CLLE Phase 2: **$2B of POs**, **94% automated** (from ~17%), **$150M tax efficiencies** on $15.6B of POs. Agentic PO Close: **70% case reduction**, #1→#172. 2026 self-review strategy: *"Scaling AI-First Outcomes… embed AI-driven automation into the core of Buy@ product lifecycles."* **100% clean SOX record** as design authority. *Caveat: Expense Management evidence is thinner than Procurement/Sourcing/AP.* | **Dhaval Gandhi** (Direct Manager, Meta): *"She's mastered the Source-to-Pay process, custom applications, and building relationships... shined in her role and became a go-to expert for procurement."* |
| **B3** | 3+ yrs leading & launching AI/ML or automation products, concept → scaled production | **Strong** | Shipped to production at Meta scale: **Buy@ Agentic AI Assistant** (LLM function-calling for autonomous PO modifications), **Agentic PO Close** (70% case reduction, case rank #1→#172 — independently verified by 2025 manager review), **ML/RAG classification engine** for direct/indirect purchasing taxonomy. Automation portfolio: CLLE, de-obligation workflows, Dot Release automation, Rebate Management automation → **31,000+ hours saved**. MIT Professional Certificate in Applied Generative AI (2024). *Caveat: pure AI/ML launches concentrate in 2024–2025 (~2 yrs), under the literal 3-yr AI-only bar; cleared when the JD's "or automation" disjunction is honored. Self-review lists "Scaling AI-First Outcomes" as a growth area. The 70%/50%/40% PO-close figures are inconsistent across documents.* | **Jin Lim, CPA** (Accounting, OpenAI, ex-Meta): *"Roopal has been our primary Application Manager leading a crucial initiative we currently have on-going at Meta, and she has absolutely excelled in her role!"* |

### Other Qualifications

| ID | Requirement (JD2) | Rating | Evidence & Metrics (source: `About me/`) | Aligned LinkedIn Recommendation |
|:---|:---|:---:|:---|:---|
| **O1** | Managing a Spend/Finance roadmap with Business and P&T stakeholders | **Strong** | Ran **8 concurrent roadmap projects in Sep '25 with 0 at-risk** (CLLE Ph2, DRCC, Oracle Spend, Beignet, COO, Agentic AI, Category Cleanup, SOX). Owned Budget-to-Spend strategy; led PO conversion strategy to carry 2026 budgets forward. 2025 review labels her a "Procurement Fusion Leader" uniting Supply Chain, Finance, Purchasing Eng, and MSPs. *Caveat: internal enterprise roadmap rather than commercial product roadmap.* | **Dhaval Gandhi** (Direct Manager, Meta): *"She's got a knack for working with both our tech team and business team, understanding their needs and helping to create custom solutions."* |
| **O2** | Integrating ERP (preferably Workday Spend) with supplier networks, payments, tax engines, data platforms | **Strong** | Oracle Fusion ↔ EBS ↔ Model N ↔ custom 1P tools via REST/SOAP at $B+ volume with no data drift. CLLE wired Tax + Sourcing + Intercompany + Accounting: **$150M tax efficiencies**, **$1B tax dollars saved** on $15.6B POs. Deployed **Next.js external supplier portal** + headless Buy@ assistant. At Marvell: administered Model N commercial platform at $3B revenue company. *Caveat: no Workday Spend experience specifically; Oracle Fusion Procurement is the direct market equivalent.* | **Esther Jeong, PMP** (Business Controls Lead, Meta): *"seasoned experience developing and strategizing solutions."* |
| **O3** | Lead user stories and manage story slotting to sprint cycles | **Adjacent Experience** | Authored Purchasing-scope PRD for Oracle Spend Management, delivered **100% on time in Q4 2025**. Stood up 0→1 **"Dot Release"** intake process to slot unscheduled high-priority work into release trains. Manages UAT and release readiness across 8 concurrent streams. Beignet: 18-hr war room, ~7,700 PO lines fixed before Day-1 cutover. *Caveat: documented practice emphasizes PRDs, release trains, and intake governance rather than literal Jira sprint/story-point slotting. 2025 review flags scoping rigor and UAT readiness as growth areas.* | **Meiyappan Sathappan** (Director, Enterprise AI, Marvell): *"project went live without any delay."* |
| **O4** | Leading high-performing agile teams incl. offshore & vendor partners | **Strong** | Designated **"Procurement Fusion Leader"** across Supply Chain, Finance, Purchasing Eng, and MSPs. Mentored AMs and MSP partners with zero production downtime while scaling capacity. Aligned 6 teams on CLLE (Tax, Sourcing, Eng, Finance, Ops, Infra). 2024 review: *"managed an incredibly complex space entirely by yourself."* *Caveat: influence-based leadership, not direct-report line management.* | **Dhaval Gandhi** (Direct Manager, Meta): *"Her ability to bridge the technical divide between engineering, business stakeholders, and leadership without direct authority."* |
| **O5** | Translating ambiguous business problems into product requirements & technical specs | **Strong** | CLLE: long-standing milestone-billing limitation turned into automated solution with "grandfathering" logic for **$2B of legacy POs** → $150M tax efficiencies, 31k hours saved, 94% automation. Beignet ($27B JV): 18-hour overnight war room resolving ~7,700 PO lines, averting Day-1 reporting corruption. Oracle Spend PRD 100% on-time. 2024 review: *"You managed an incredibly complex space entirely by yourself."* | **Eimear Kelly** (Revenue Manager, Meta): *"she has a rare ability to cut through complexity, problem-solve quickly, and drive the right solutions."* |
| **O6** | Communicating complex technical concepts and strategy to senior executives | **Adjacent Experience** | Multi-million-dollar executive business cases: **$150M tax efficiencies**, **$180M damages avoided**, **$3.6B capital recovered**, 31,000 hours eliminated. Direct CFO endorsement. *Caveat: 2025 Meta review explicitly flags business-facing communication polish — deck structure, conciseness, explicit asks — as a growth area. Senior-exec communication has been largely with internal Meta/Marvell execs rather than external CFO/CIO buyers.* | **Dean Butler** (CFO, Silicon Labs): *"Roopal supported me and my team while at Marvell administering our Model N platform at our $3B revenue company... I always appreciated Roopal's personal drive for continuous improvement which sets her apart from others."* |
| **O7** | Familiarity with the AI stack: agents, LLMs, data pipelines, MLOps | **Knowledgeable** | **Agents**: Productionized Agentic PO Close (70% reduction, #1→#172). **LLMs**: Shipped Buy@ conversational assistant. **Hands-on**: Claude Code, Google Antigravity, Lovable, LLM function-calling. *Gap: no documented ownership of production data pipelines or MLOps infrastructure (training, feature stores, model deployment, monitoring). Self-review lists "Scaling AI-First Outcomes" as a growth area.* | **Jin Lim, CPA** (Accounting, OpenAI, ex-Meta): *"Roopal has been our primary Application Manager leading a crucial initiative we currently have on-going at Meta, and she has absolutely excelled in her role!"* |
| **O8** | Workday Financials/Spend certifications (Procurement, Expenses, Supplier Accounts, FDM) — highly preferred | **Not Strong** | **No Workday platform experience and no Workday certifications** in the records. Closest equivalent: Oracle Fusion Cloud Procurement & Financials (OSM Purchasing PRD delivered 100% on-time Q4 '25) + 20 yrs on Oracle EBS iProcurement and Meta's S2P platform. Shared S2P primitives (requisition→PO→supplier→invoice→payment, supplier master, FDM-equivalent segments) mean the ramp to Workday certifications would be short. | **Dhaval Gandhi** (Direct Manager, Meta): *"She's mastered the Source-to-Pay process, custom applications, and building relationships... shined in her role and became a go-to expert for procurement."* |

---

## Scorecard

| Rating | Count | IDs |
|:---|:---:|:---|
| Expert | 1 | B2 |
| Strong | 6 | B1, B3, O1, O2, O4, O5 |
| Adjacent Experience | 3 | O3, O6, O7† |
| Knowledgeable | 1 | O7 |
| Not Strong | 1 | O8 |

†O7 counted under Knowledgeable only (listed here once).

**Corrected total (11 reqs):** Expert ×1 · Strong ×6 · Adjacent Experience ×2 · Knowledgeable ×1 · Not Strong ×1.

---

## Delta vs. Prior Sequential-Sonnet Run (same file, previous version)

| ID | Prior sequential-Sonnet rating | This parallel-fanout rating | Change |
|:---|:---:|:---:|:---|
| B1 | Strong | Strong | — |
| B2 | Expert | Expert | — |
| B3 | **Adjacent Experience** | **Strong** | ↑ one tier — parallel subagent honored the JD's "or automation products" disjunction, giving credit for CLLE/de-obligation/Dot Release automation portfolio on top of the 2024–2025 agentic AI work. |
| O1 | Strong | Strong | — |
| O2 | Strong | Strong | — |
| O3 | Adjacent Experience | Adjacent Experience | — |
| O4 | Strong | Strong | — |
| O5 | Strong | Strong | — |
| O6 | Adjacent Experience | Adjacent Experience | — |
| O7 | Knowledgeable | Knowledgeable | — |
| O8 | Not Strong | Not Strong | — |

Only B3 shifted. All other requirements landed on the same tier across both runs — a strong consistency signal for the rubric and evidence corpus.

---

## Key Takeaways

- **Lead with:** 20 years of S2P depth (B2 = Expert — the only Expert rating), native Oracle EBS iProcurement authorship, and Meta scale ($56B → $157B spend, $150M tax efficiencies, 31k hours saved, 94% PO automation).
- **Main risks for Workday Principal PM, Spend:**
  1. **O8 — Workday certifications absent.** Only "Not Strong" on the sheet; Oracle Fusion depth means short ramp but zero platform-specific evidence today.
  2. **O7 — AI stack is half-covered.** Agents + LLMs are production-proven; data pipelines + MLOps are not.
  3. **O6 — Executive communication polish** flagged by 2025 Meta review; mitigated by CFO (Dean Butler) recommendation but still "Adjacent."
  4. **O3 — Sprint/story-slotting discipline** not explicitly documented; manages PRDs + release trains instead.
  5. **Title/level framing** — "Principal PM" vs. Roopal's "Applications Manager" title history (though scope and IC level map to Principal).
- **Data hygiene before applying:** reconcile the PO-close reduction figure (70% / 50% / 40% across documents) and hours-saved figure (31,000 / 18,000) to a single number per metric.
