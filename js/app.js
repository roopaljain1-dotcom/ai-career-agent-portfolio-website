/**
 * Roopal Jain Portfolio - Main Application Logic
 * Initializes UI components, screenshot lightbox, calendar booking modal,
 * and boots the AI Career Agent.
 */

const app = {
  init() {
    this.renderMetrics();
    this.renderAboutSections();
    this.renderRecommendations();
    this.initAgent();
    this.setupScrollListeners();
    this.setupAboutNavScrollSpy();
    this.setupModalListeners();
    this.setupDropdowns();
    this.setupHashNavigation();
  },

  /**
   * 1. Render Hero Live Metrics Strip
   */
  renderMetrics() {
    const strip = document.getElementById('metrics-strip');
    if (!strip) return;

    const metrics = KNOWLEDGE_BASE.executiveProfile.keyMetrics;
    strip.innerHTML = metrics.map((m, idx) => `
      <div class="card metric-card">
        <div class="metric-value">
          ${m.value}
        </div>
        <div style="font-weight: 700; font-size: 0.95rem; color: var(--text-main); margin-bottom: 0.2rem;">
          ${m.label}
        </div>
        <div class="metric-label">
          ${m.detail}
        </div>
      </div>
    `).join('');
  },

  /**
   * 2. Render Larry Auyeung Inspired About Me Multi-Section Architecture
   */
  renderAboutSections() {
    this.renderSpecialties();
    this.renderExperience();
    this.renderEducation();
    this.renderVolunteering();
    this.renderSkills();
    this.renderCourses();
  },

  /**
   * 2a. Specialties (6 Core Competency Domains)
   */
  renderSpecialties() {
    const grid = document.getElementById('specialties-grid');
    if (!grid) return;

    const specs = KNOWLEDGE_BASE.specialties;
    grid.innerHTML = specs.map(s => `
      <div class="card specialty-card">
        <div>
          <div class="specialty-icon">${s.icon}</div>
          <h3 class="specialty-title">${s.title}</h3>
          <p class="specialty-desc">${s.desc}</p>
        </div>
        <ul class="specialty-bullets">
          ${s.bullets.map(b => `
            <li class="specialty-bullet">
              <span>▹</span>
              <div>${b}</div>
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');
  },

  /**
   * 2b. Professional Experience (Verbatim from Resume)
   */
  renderExperience() {
    const list = document.getElementById('experience-list');
    if (!list) return;

    const exps = KNOWLEDGE_BASE.experience;
    list.innerHTML = exps.map(exp => `
      <div class="experience-card" id="exp-${exp.id}">
        <div class="exp-header">
          <div>
            <div class="exp-company">
              ${exp.company}
              <span class="exp-location">(${exp.location})</span>
            </div>
            <div class="exp-role-badge">${exp.role}</div>
          </div>
          <span class="exp-period">${exp.period}</span>
        </div>

        <div class="exp-summary">${exp.summary}</div>

        <div class="exp-subsections">
          ${exp.subsections.map(sub => `
            <div class="exp-category-block">
              <div class="exp-category-title">${sub.title}</div>
              <ul class="exp-items-list">
                ${sub.items.map(item => `
                  <li class="exp-item-bullet">
                    <strong>${item.heading}:</strong> ${item.detail}
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  },

  /**
   * 2c. Education
   */
  renderEducation() {
    const container = document.getElementById('education-container');
    if (!container) return;

    container.innerHTML = KNOWLEDGE_BASE.education.map(edu => `
      <div class="edu-card">
        <div class="edu-header">
          <div>
            <div class="edu-degree">${edu.degree}</div>
            <div class="edu-institution">${edu.institution} • ${edu.location}</div>
          </div>
          <span class="badge badge-strong" style="font-size: 0.85rem;">${edu.gpa}</span>
        </div>
        <div class="edu-desc">${edu.description}</div>
      </div>
    `).join('');
  },

  /**
   * 2d. Volunteering & Leadership
   */
  renderVolunteering() {
    const container = document.getElementById('volunteering-container');
    if (!container) return;

    container.innerHTML = KNOWLEDGE_BASE.volunteering.map(vol => `
      <div class="vol-card">
        <div class="vol-header">
          <div>
            <div class="vol-title">${vol.title}</div>
            <div class="vol-org">${vol.organization}</div>
          </div>
          <span class="badge badge-adjacent" style="font-size: 0.82rem;">${vol.period}</span>
        </div>
        <div class="vol-desc">${vol.description}</div>
      </div>
    `).join('');
  },

  /**
   * 2e. Skills Matrix
   */
  renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;

    container.innerHTML = KNOWLEDGE_BASE.skills.map(cat => `
      <div class="skills-category-card">
        <div class="skills-category-title">
          <span>⚡</span>
          <span>${cat.category}</span>
        </div>
        <div class="skills-pill-wrap">
          ${cat.skills.map(s => `
            <span class="skill-pill">${s}</span>
          `).join('')}
        </div>
      </div>
    `).join('');
  },

  /**
   * 2f. Courses & Certifications
   */
  renderCourses() {
    const grid = document.getElementById('courses-grid');
    if (!grid) return;

    grid.innerHTML = KNOWLEDGE_BASE.courses.map(c => `
      <div class="course-card">
        <div>
          <span class="course-badge">${c.badge}</span>
          <div class="course-title">${c.name}</div>
          <div class="course-institution">${c.institution} • <strong>${c.year}</strong></div>
          <div class="course-detail">${c.detail}</div>
        </div>
      </div>
    `).join('');
  },

  /**
   * Setup Active Link Tracking for About Me Sub-Navigation
   */
  setupAboutNavScrollSpy() {
    const sections = document.querySelectorAll('.about-sub-section');
    const navLinks = document.querySelectorAll('.about-nav-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-15% 0px -70% 0px',
      threshold: 0
    });

    sections.forEach(sec => observer.observe(sec));
  },

  /**
   * 3. Render Authentic LinkedIn Screenshot Gallery
   * Critical requirement: Display authentic LinkedIn screenshots with lightbox zoom.
   * User feedback: Hyperlink names to pop out authentic recommendation screenshot.
   */
  renderRecommendations() {
    const grid = document.getElementById('recs-grid');
    if (!grid) return;

    const recs = KNOWLEDGE_BASE.recommendations;
    grid.innerHTML = recs.map(r => `
      <div class="card rec-card">
        <div class="rec-header">
          <div class="rec-author">
            <div class="rec-avatar-initial">${r.name.charAt(0)}</div>
            <div>
              <a href="javascript:void(0)" class="rec-name-link" onclick="app.openLightbox('${encodeURI(r.image)}', '${r.name.replace(/'/g, "\\'")}', '${r.role.replace(/'/g, "\\'")}')" title="Click to pop out authentic LinkedIn recommendation">
                ${r.name} <span style="font-size: 0.8rem; color: var(--cyan-primary);">↗</span>
              </a>
              <div class="rec-role">${r.role} • <strong>${r.company}</strong></div>
            </div>
          </div>
          <span class="badge badge-strong" style="font-size: 0.72rem;">Verified LinkedIn</span>
        </div>

        <div class="rec-image-container" onclick="app.openLightbox('${encodeURI(r.image)}', '${r.name.replace(/'/g, "\\'")}', '${r.role.replace(/'/g, "\\'")}')" title="Click to view authentic LinkedIn screenshot">
          <img src="${encodeURI(r.image)}" alt="LinkedIn Recommendation from ${r.name}" class="rec-image" loading="lazy" />
          <div class="rec-zoom-overlay">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            <span>Click to Enlarge Authentic Screenshot</span>
          </div>
        </div>

        <div class="rec-footer">
          <div class="rec-highlight">"${r.quote}"</div>
          <div style="font-size: 0.76rem; font-family: var(--font-mono); color: var(--cyan-hover);">
            ${r.keyStrengths}
          </div>
          <div style="margin-top: 0.6rem;">
            <button class="btn btn-secondary btn-sm" style="width: 100%; justify-content: center; font-size: 0.82rem;" onclick="app.openLightbox('${encodeURI(r.image)}', '${r.name.replace(/'/g, "\\'")}', '${r.role.replace(/'/g, "\\'")}')">
              🔍 Read Full Endorsement (${r.name.split(' ')[0]}) ↗
            </button>
          </div>
        </div>
      </div>
    `).join('');
  },

  /**
   * 4. Initialize AI Career Agent Engine
   */
  initAgent() {
    agentEngine = new CareerAgentEngine('chat-history');
  },

  /**
   * 5. Lightbox Modal for Screenshots
   */
  openLightbox(imageSrc, authorName, authorRole) {
    const modal = document.getElementById('lightbox-modal');
    const imgEl = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');

    if (modal && imgEl && captionEl) {
      imgEl.src = imageSrc;
      captionEl.innerHTML = `<strong style="color: var(--text-main); font-size: 1.05rem;">${authorName}</strong> <span style="color: var(--text-muted); font-size: 0.9rem;">— ${authorRole}</span> <span class="badge badge-strong" style="margin-left: 0.5rem; font-size: 0.75rem;">Authentic LinkedIn Endorsement</span>`;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  },

  /**
   * Pop out recommendation modal by person name (used by rubric table citations)
   */
  openLightboxByName(authorName) {
    if (!authorName) return;
    const cleanSearch = authorName.toLowerCase().trim();
    const rec = KNOWLEDGE_BASE.recommendations.find(r => 
      r.name.toLowerCase().includes(cleanSearch) || 
      cleanSearch.includes(r.name.toLowerCase().split(' ')[0])
    );

    if (rec) {
      this.openLightbox(encodeURI(rec.image), rec.name, `${rec.role} • ${rec.company}`);
    } else {
      // If direct match not found, fallback to first available verified recommendation
      const fallback = KNOWLEDGE_BASE.recommendations[0];
      this.openLightbox(encodeURI(fallback.image), fallback.name, `${fallback.role} • ${fallback.company}`);
    }
  },

  closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  /**
   * 6. Google Calendar Booking Modal
   */
  openCalendarModal(source = "portfolio_cta") {
    if (window.AnalyticsTracker) {
      window.AnalyticsTracker.trackCallBookingClick(source);
    }
    const modal = document.getElementById('calendar-modal');
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  },

  closeCalendarModal() {
    const modal = document.getElementById('calendar-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  /**
   * Setup Listeners
   */
  setupScrollListeners() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
    });
  },

  setupModalListeners() {
    // Escape key closes modals
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeLightbox();
        this.closeCalendarModal();
      }
    });

    // Backdrop click closes
    const lightboxModal = document.getElementById('lightbox-modal');
    lightboxModal?.addEventListener('click', (e) => {
      if (e.target === lightboxModal) this.closeLightbox();
    });

    const calModal = document.getElementById('calendar-modal');
    calModal?.addEventListener('click', (e) => {
      if (e.target === calModal) this.closeCalendarModal();
    });
  },

  /**
   * Dropdown Menu Interactions
   */
  setupDropdowns() {
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(dd => {
      const toggle = dd.querySelector('.dropdown-toggle');
      if (!toggle) return;
      toggle.addEventListener('click', (e) => {
        if (window.innerWidth <= 900) {
          e.preventDefault();
          dd.classList.toggle('open');
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-dropdown')) {
        dropdowns.forEach(dd => dd.classList.remove('open'));
      }
    });
  },

  /**
   * Deep-Linking & Hash Navigation for About Me Subpages
   */
  setupHashNavigation() {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const lower = hash.toLowerCase();
      let target = document.querySelector(hash);
      if (!target) {
        if (lower === '#certifications' || lower === '#courses') {
          target = document.getElementById('courses') || document.getElementById('certifications');
        }
      }
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const navLinks = document.querySelectorAll('.about-nav-link');
          navLinks.forEach(link => {
            const linkHref = link.getAttribute('href')?.toLowerCase();
            if (linkHref === lower || (lower.includes('cert') && linkHref?.includes('cours')) || (lower.includes('cours') && linkHref?.includes('cert'))) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }, 150);
      }
    };

    window.addEventListener('hashchange', scrollToHash);
    if (window.location.hash) {
      scrollToHash();
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
