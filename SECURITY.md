# Security & Privacy Policy

## Protecting Secrets & Personal Data
This repository is designed as a public mentoring template. Before pushing or opening a Pull Request, ensure:
- **No API keys** (`GEMINI_API_KEY`, `OPENAI_API_KEY`, OAuth tokens) are committed anywhere. Store keys only in Google Apps Script **Script Properties** or local `.env` files (gitignored).
- **No confidential employer data** or unredacted performance reviews are committed. Keep raw evidence in `About me/` (which is excluded in `.gitignore`).
- **Visitor privacy:** `js/tracker.js` collects only session interaction metadata and voluntary lead submissions.

## Reporting a Vulnerability
If you spot an exposed secret, XSS issue, or privacy flaw, please open a private report or contact the repository maintainer directly rather than posting sensitive details publicly.
