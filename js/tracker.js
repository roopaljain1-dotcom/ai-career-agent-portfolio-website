/**
 * Roopal Jain Portfolio - Analytics & Interaction Tracker
 * Logs interactions to Google Sheets Webhook and tracks:
 * - Selected Persona
 * - Submitted Job Description text & length
 * - Visitor questions & coaching queries
 * - 30-min call booking CTA clicks (conversion status)
 */

const AnalyticsTracker = {
  // Live Google Apps Script Web App Webhook URL
  WEBHOOK_URL: "https://script.google.com/macros/s/AKfycbyTXzexF4DXbdL8hYbh0DK_FfyQmn6iOtXkqcTRtaneIOmn5DR0QmqjQGiDeG8tJm93qw/exec",

  /**
   * Get or generate a persistent session ID for the visitor session
   */
  getSessionId() {
    let sid = sessionStorage.getItem('roopal_visitor_sid');
    if (!sid) {
      sid = 'sid_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now().toString(36);
      sessionStorage.setItem('roopal_visitor_sid', sid);
    }
    return sid;
  },

  /**
   * Check if visitor has clicked to book a call during this session
   */
  hasBookedCall() {
    return sessionStorage.getItem('roopal_booked_call') === 'true';
  },

  /**
   * Send event payload to Google Sheet Webhook
   */
  logEvent(eventType, payload = {}) {
    const sessionId = this.getSessionId();
    const persona = (window.agentEngine && window.agentEngine.currentPersona) ? window.agentEngine.currentPersona : "unknown";
    const bookedCall = this.hasBookedCall();

    const data = {
      sessionId: sessionId,
      persona: persona,
      eventType: eventType,
      bookedCallClicked: bookedCall,
      timestamp: new Date().toISOString(),
      ...payload
    };

    console.log(`[AnalyticsTracker] Sending event: ${eventType}`, data);

    try {
      fetch(this.WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors', // Standard for Google Apps Script Web Apps
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).catch(err => {
        console.debug("[AnalyticsTracker] Event logged silently:", err);
      });
    } catch (err) {
      console.debug("[AnalyticsTracker] Silent tracking notice:", err);
    }
  },

  /**
   * Track when a visitor selects a persona
   */
  trackPersonaSelection(persona) {
    this.logEvent("persona_selected", {
      persona: persona,
      query: `Visitor identified as: ${persona}`
    });
  },

  /**
   * Track when a visitor pastes/submits a Job Description
   */
  trackJDSubmission(jdText) {
    // Store in localStorage as local backup
    try {
      localStorage.setItem('roopal_last_submitted_jd', jdText);
      localStorage.setItem('roopal_last_submitted_jd_time', new Date().toISOString());
    } catch (e) {}

    this.logEvent("jd_submitted", {
      jdText: jdText,
      query: `Submitted JD (${jdText.length} characters)`
    });
  },

  /**
   * Track when a visitor clicks to book a 30-min call
   */
  trackCallBookingClick(source = "unknown") {
    sessionStorage.setItem('roopal_booked_call', 'true');
    this.logEvent("book_call_clicked", {
      query: `Visitor clicked 30-min Google Calendar booking CTA from: ${source}`,
      bookedCallClicked: true
    });
  },

  /**
   * Track questions asked to the agent
   */
  trackQuestion(question, answerType = "general") {
    this.logEvent("question_asked", {
      query: question,
      question: question,
      answerType: answerType
    });
  },

  /**
   * Track exit-intent lead & experience feedback submission
   */
  trackLeadFeedback({ email = "", linkedin = "", comments = "", timeOnSiteSec = 0 }) {
    const summary = `Lead Capture (${timeOnSiteSec}s) | Email: ${email || "N/A"} | LinkedIn: ${linkedin || "N/A"} | Comments: ${comments || "None"}`;
    this.logEvent("lead_exit_feedback", {
      email,
      linkedin,
      comments,
      timeOnSiteSec,
      query: summary,
      question: summary
    });
  },

  /**
   * Exit-Intent Lead Capture (> 1 minute on site)
   * Prompts potential hiring / business leads for Email, LinkedIn, and optional feedback
   * when they move to leave the tab or close the website after 60+ seconds.
   */
  initExitIntentLeadCapture() {
    const MIN_STAY_MS = 60 * 1000; // 1 minute
    const START_KEY = 'roopal_visit_start_ts';
    const DONE_KEY = 'roopal_lead_prompt_done';

    if (!sessionStorage.getItem(START_KEY)) {
      sessionStorage.setItem(START_KEY, String(Date.now()));
    }

    const hasStayedOneMinute = () => {
      const start = parseInt(sessionStorage.getItem(START_KEY) || String(Date.now()), 10);
      return (Date.now() - start) >= MIN_STAY_MS;
    };

    const isDone = () => sessionStorage.getItem(DONE_KEY) === 'true';

    const ensureModal = () => {
      if (document.getElementById('lead-exit-modal')) return document.getElementById('lead-exit-modal');

      const modal = document.createElement('div');
      modal.className = 'modal-backdrop';
      modal.id = 'lead-exit-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Connect with Roopal Jain');

      modal.innerHTML = `
        <div class="modal-card" style="max-width: 540px;">
          <button class="modal-close-btn" id="lead-exit-close-btn" aria-label="Close Modal">✕</button>
          <div style="margin-bottom: 1.25rem;">
            <span class="badge badge-strong" style="margin-bottom: 0.5rem;">Hiring &amp; Advisory Leads</span>
            <h3 style="font-size: 1.35rem; font-weight: 700; color: var(--text-main); margin-top: 0.35rem;">
              Before You Go — Let's Stay Connected
            </h3>
            <p style="font-size: 0.92rem; color: var(--text-muted); margin-top: 0.45rem; line-height: 1.55;">
              Exploring a Staff / Lead Product Manager role, Enterprise Architecture advisory, or strategic partnership? Leave your details and I will follow up directly.
            </p>
          </div>

          <form id="lead-exit-form" style="display: flex; flex-direction: column; gap: 0.95rem;">
            <div>
              <label for="lead-email-input" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.35rem;">
                Email Address
              </label>
              <input type="email" id="lead-email-input" class="form-input" placeholder="you@company.com" style="width: 100%; padding: 0.65rem 0.9rem; font-size: 0.92rem;">
            </div>

            <div>
              <label for="lead-linkedin-input" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.35rem;">
                LinkedIn Profile Link
              </label>
              <input type="url" id="lead-linkedin-input" class="form-input" placeholder="https://www.linkedin.com/in/your-profile" style="width: 100%; padding: 0.65rem 0.9rem; font-size: 0.92rem;">
            </div>

            <div>
              <label for="lead-comments-input" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.35rem;">
                Comments <span style="font-weight: 400; color: var(--text-dim);">(optional — role context, opportunity, or website experience)</span>
              </label>
              <textarea id="lead-comments-input" class="form-input" rows="3" placeholder="e.g., Hiring for Staff Technical PM, interested in S2P / Agentic AI background, or feedback on the AI Career Agent..." style="width: 100%; padding: 0.65rem 0.9rem; font-size: 0.92rem; resize: vertical;"></textarea>
            </div>

            <div id="lead-exit-error" style="display: none; font-size: 0.84rem; color: #DC2626; font-weight: 500;"></div>

            <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; margin-top: 0.35rem;">
              <button type="button" id="lead-exit-skip-btn" class="btn btn-secondary btn-sm">No thanks</button>
              <button type="submit" class="btn btn-primary">Send &amp; Connect</button>
            </div>
          </form>

          <div id="lead-exit-success" style="display: none; text-align: center; padding: 1.5rem 0.5rem;">
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">✅</div>
            <h4 style="font-weight: 700; color: var(--text-main); margin-bottom: 0.4rem;">Thank you for connecting!</h4>
            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1.1rem;">
              Your details and feedback have been recorded. Roopal will reach out shortly.
            </p>
            <button type="button" id="lead-exit-done-btn" class="btn btn-primary btn-sm">Close</button>
          </div>
        </div>
      `;

      document.body.appendChild(modal);

      const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        sessionStorage.setItem(DONE_KEY, 'true');
      };

      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      modal.querySelector('#lead-exit-close-btn').addEventListener('click', closeModal);
      modal.querySelector('#lead-exit-skip-btn').addEventListener('click', closeModal);
      modal.querySelector('#lead-exit-done-btn').addEventListener('click', closeModal);

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
          closeModal();
        }
      });

      modal.querySelector('#lead-exit-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = modal.querySelector('#lead-email-input').value.trim();
        const linkedin = modal.querySelector('#lead-linkedin-input').value.trim();
        const comments = modal.querySelector('#lead-comments-input').value.trim();
        const errEl = modal.querySelector('#lead-exit-error');

        if (!email && !linkedin) {
          errEl.textContent = 'Please provide your email address or LinkedIn profile link.';
          errEl.style.display = 'block';
          return;
        }
        errEl.style.display = 'none';

        const start = parseInt(sessionStorage.getItem(START_KEY) || String(Date.now()), 10);
        const timeOnSiteSec = Math.round((Date.now() - start) / 1000);

        AnalyticsTracker.trackLeadFeedback({ email, linkedin, comments, timeOnSiteSec });
        sessionStorage.setItem(DONE_KEY, 'true');

        modal.querySelector('#lead-exit-form').style.display = 'none';
        modal.querySelector('#lead-exit-success').style.display = 'block';
      });

      return modal;
    };

    const maybeShowModal = () => {
      if (isDone() || !hasStayedOneMinute()) return;
      // Avoid stacking on top of an already open modal (e.g., Calendar or Lightbox)
      if (document.querySelector('.modal-backdrop.active')) return;

      const modal = ensureModal();
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      sessionStorage.setItem(DONE_KEY, 'true');
    };

    // Desktop exit intent: cursor moves toward top tab bar / close button
    document.addEventListener('mouseleave', (e) => {
      if (e.clientY <= 8) {
        maybeShowModal();
      }
    });

    // Tab switch / minimize after >= 1 minute: modal is ready when visitor returns to tab
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        maybeShowModal();
      }
    });
  }
};

window.AnalyticsTracker = AnalyticsTracker;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => AnalyticsTracker.initExitIntentLeadCapture());
} else {
  AnalyticsTracker.initExitIntentLeadCapture();
}
