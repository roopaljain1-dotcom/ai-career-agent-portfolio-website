# Portfolio & AI Career Agent Template (RoopalJain.com)

> **A $0/month open-source template & mentoring guide** for job seekers who want to build a high-converting personal portfolio with an **interactive AI Career Agent**, **JD-to-experience rubric**, **exit-intent lead capture**, and a **Product Metrics Dashboard**.

---

## Why This Exists (For Job Seekers)
Recruiters and hiring managers spend ~60 seconds scanning a profile. Instead of making them hunt through a static PDF resume, this template lets them:
1. **Paste a Job Description** and immediately see a structured, cited **6-tier fit rubric** grounded in your real achievements.
2. **Ask follow-up questions** answered from your verified track record (with scroll-anchored reading UX).
3. **Book a 30-minute call** or leave their **Email + LinkedIn** via a 1-minute exit-intent lead form.
4. Give **you** a **PM Analytics Dashboard** (`dashboard.html`) backed by Google Sheets at **$0/month**.

---

## Architecture ($0/Month Stack)

```
Browser (HTML / CSS / Vanilla JS)
 ├── index.html + js/agent-engine.js    -> Persona gate, JD rubric, grounded Q&A
 ├── js/knowledge-base.js               -> Your curated metrics, projects & quotes
 ├── js/tracker.js                      -> Event tracking + 1-min exit-intent lead modal
 └── dashboard.html                     -> Conversion funnel, KPIs & CSV export
          │
          ▼  POST / GET (HTTPS)
Google Apps Script (tools/google_apps_script_llm.js) — $0 Hosting
 ├── Gemini 2.5 Flash-Lite (Free Tier)  -> $0/month AI JD evaluation & custom Q&A
 ├── CacheService (6-hr MD5 cache)      -> Repeat JDs/questions cost $0
 └── Google Sheets ("Interactions")     -> Append-only lead & analytics log
```

---

## Step-by-Step Guide: Build Your Own Site

### 1. Clone & Run Locally
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
node server.cjs
```
Open **http://localhost:3888** (and **http://localhost:3888/dashboard.html** for your metrics dashboard).

### 2. Personalize Your Content
Edit these files with your own **verified, public-safe** career facts:
- `js/knowledge-base.js`: Update your bio, metrics strip, experience bullets, education, skills, sample JD, and recommender quotes.
- `index.html` & subpages (`about.html`, `experience.html`, `education.html`, `skills.html`, `specialties.html`, `volunteering.html`, `courses.html`): Update your headline, location card, headshot (`assets/`), LinkedIn URL, and calendar booking link.
- **Privacy Rule:** Never commit confidential employer documents, unredacted performance reviews, or API keys. Keep raw source files in gitignored folders.

### 3. Set Up the Free AI & Analytics Backend ($0)
1. Create a free **Google AI Studio** key (`GEMINI_API_KEY`) at [aistudio.google.com/apikey](https://aistudio.google.com/apikey) *(do not enable billing to stay on the $0 free tier)*.
2. Create a Google Sheet → **Extensions → Apps Script**.
3. Copy the code from `tools/google_apps_script_llm.js` into `Code.gs`.
4. Go to **Project Settings → Script Properties** and add `GEMINI_API_KEY` = `AIza...`.
5. Click **Deploy → New deployment → Web app** (Execute as: *Me*, Who has access: *Anyone*).
6. Copy the `/exec` Web App URL into `WEBHOOK_URL` inside `js/tracker.js`.

### 4. Deploy Live for $0/Month (e.g., Namecheap + Cloudflare Pages / GitHub Pages)
- **Cloudflare Pages:** Upload the public site files (or connect your GitHub repo), then add your custom domain under **Custom domains** and point your Namecheap DNS/nameservers.
- **GitHub Pages:** Enable **Settings → Pages → Deploy from branch (`main`)**, add your custom domain, and configure Namecheap `A` + `CNAME` records.

---

## Repository Structure

| Path | Purpose |
| :--- | :--- |
| `index.html` | Main landing page with hero, location card, recommendations & AI Career Agent |
| `dashboard.html` | Private PM analytics dashboard (funnel, KPIs, leads table, CSV export) |
| `js/agent-engine.js` | Interactive career agent state machine + low-cost hybrid LLM caller |
| `js/knowledge-base.js` | Curated career data, metrics, and coaching Q&A responses |
| `js/tracker.js` | Google Sheets analytics logger + 1-minute exit-intent lead capture modal |
| `tools/google_apps_script_llm.js` | $0 serverless Apps Script backend (Gemini/OpenAI + caching + Sheets) |
| `server.cjs` | Lightweight local Node.js static dev server (`http://localhost:3888`) |
| `.claude/hooks/` | Guardrail hooks (PII/secrets check, append-only Sheets guard, evidence grounding) |

---

## Contributing & Mentoring
Want to adapt this for your own job search or improve the template for others? See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License
Released under the [MIT License](LICENSE).
