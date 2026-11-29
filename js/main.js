/* ==========================================================================
   FCPS SHARED UI, NAVIGATION, INTERACTIVE FILTERS, MODALS & FORMS
   ========================================================================== */

(function () {
  'use strict';

  const currentPage = document.body.dataset.page || 'home';

  const NAV_ITEMS = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About FCPS', href: 'about.html' },
    { id: 'academics', label: 'Academics', href: 'academics.html' },
    { id: 'admissions', label: 'Admissions', href: 'admissions.html' },
    { id: 'campus', label: 'Campus Life', href: 'campus.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  const ICONS = {
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  function injectHeaderAndFooter() {
    const headerMount = document.getElementById('site-header-mount');
    const footerMount = document.getElementById('site-footer-mount');
    const inst = window.FCPS_DATA ? window.FCPS_DATA.institution : {};

    if (headerMount) {
      const navLinksHtml = NAV_ITEMS.map(
        (item) =>
          `<a href="${item.href}" class="nav__link ${currentPage === item.id ? 'is-active' : ''}">${item.label}</a>`
      ).join('');

      const mobileLinksHtml = NAV_ITEMS.map(
        (item) =>
          `<a href="${item.href}" class="${currentPage === item.id ? 'is-active' : ''}">${item.label}</a>`
      ).join('');

      headerMount.innerHTML = `
        <a class="skip-link" href="#main-content">Skip to main content</a>
        <div class="utility-bar">
          <div class="container utility-bar__inner">
            <div class="utility-bar__meta">
              <span class="utility-bar__item">${ICONS.pin} Kabal, Swat, Pakistan</span>
              <span class="utility-bar__item">${ICONS.phone} ${inst.phone || '+92 (946) 755-0142'}</span>
              <span class="utility-bar__item">${ICONS.mail} ${inst.admissionsEmail || 'admissions@fcps.edu.pk'}</span>
            </div>
            <div class="utility-bar__links">
              <a href="admissions.html#scholarships">Scholarships</a>
              <a href="admissions.html#fee-structure">Fee Structure</a>
              <a href="campus.html">Student Facilities</a>
            </div>
          </div>
        </div>
        <header class="site-header" id="site-header">
          <div class="container site-header__inner">
            <a href="index.html" class="brand" aria-label="Fatma College of Professional Sciences Home">
              <img src="assets/images/fcps-crest.svg" alt="FCPS Crest" class="brand__crest" width="44" height="48">
              <div class="brand__text">
                <span class="brand__name">Fatma College of Professional Sciences</span>
                <span class="brand__sub">Kabal, Swat · Make Success Yours!</span>
              </div>
            </a>
            <nav class="nav" aria-label="Primary Navigation">
              ${navLinksHtml}
            </nav>
            <div class="header-actions">
              <a href="admissions.html#apply" class="btn btn--primary btn--sm">Apply Now ${ICONS.arrowRight}</a>
              <button class="nav-toggle" id="mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false">
                ${ICONS.menu}
              </button>
            </div>
          </div>
        </header>
        <div class="mobile-nav" id="mobile-nav" aria-hidden="true">
          <div class="mobile-nav__head">
            <div class="brand">
              <img src="assets/images/fcps-crest.svg" alt="FCPS Crest" class="brand__crest" width="38" height="42">
              <div class="brand__text">
                <span class="brand__name">FCPS Kabal, Swat</span>
                <span class="brand__sub">Make Success Yours!</span>
              </div>
            </div>
            <button class="nav-toggle" id="mobile-menu-close" aria-label="Close navigation menu">
              ${ICONS.close}
            </button>
          </div>
          <nav class="mobile-nav__links" aria-label="Mobile Navigation">
            ${mobileLinksHtml}
          </nav>
          <div class="mobile-nav__foot">
            <a href="admissions.html#apply" class="btn btn--primary">Apply Online Now ${ICONS.arrowRight}</a>
            <a href="contact.html" class="btn btn--outline">Visit Kabal Campus</a>
          </div>
        </div>
      `;
    }

    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <a href="index.html" class="brand">
                  <img src="assets/images/fcps-crest.svg" alt="FCPS Crest" class="brand__crest" width="46" height="50">
                  <div class="brand__text">
                    <span class="brand__name" style="color: #FFFFFF;">Fatma College of Professional Sciences</span>
                    <span class="brand__sub" style="color: rgba(255,255,255,0.68);">Kabal, Swat, Pakistan</span>
                  </div>
                </a>
                <p class="footer-brand__desc">
                  Advancing clinical healthcare, computing, and professional leadership in Swat Valley through rigorous academics, modern laboratories, and mentorship.
                </p>
                <span class="footer-tagline">MAKE SUCCESS YOURS!</span>
              </div>

              <div>
                <h3 class="footer-col__title">Academics</h3>
                <ul class="footer-links">
                  <li><a href="academics.html?cat=health">Allied Health Sciences</a></li>
                  <li><a href="academics.html?cat=computing">Computing &amp; IT</a></li>
                  <li><a href="academics.html?cat=business">Management Sciences</a></li>
                  <li><a href="academics.html?cat=diploma">Diplomas &amp; Intermediate</a></li>
                  <li><a href="campus.html">Laboratories &amp; Library</a></li>
                </ul>
              </div>

              <div>
                <h3 class="footer-col__title">Admissions</h3>
                <ul class="footer-links">
                  <li><a href="admissions.html#apply">Online Admission Form</a></li>
                  <li><a href="admissions.html#process">Admission Process</a></li>
                  <li><a href="admissions.html#scholarships">Merit Scholarships</a></li>
                  <li><a href="admissions.html#fee-structure">Fee Structure</a></li>
                  <li><a href="about.html">About FCPS</a></li>
                </ul>
              </div>

              <div>
                <h3 class="footer-col__title">Campus Contact</h3>
                <ul class="footer-contact-list">
                  <li>${inst.location || 'Main Kabal Road, Kabal, Swat, Pakistan'}</li>
                  <li><strong>Admissions:</strong> ${inst.phone || '+92 (946) 755-0142'}</li>
                  <li><strong>Email:</strong> ${inst.email || 'info@fcps.edu.pk'}</li>
                  <li><strong>Portal:</strong> www.fcps.edu.pk</li>
                  <li><strong>Hours:</strong> Mon – Sat, 8:00 AM – 4:00 PM</li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span>&copy; <span id="fcps-year">2026</span> Fatma College of Professional Sciences (FCPS), Kabal, Swat. All rights reserved.</span>
              <span>Website: www.fcps.edu.pk</span>
            </div>
          </div>
        </footer>
      `;
      const yrEl = document.getElementById('fcps-year');
      if (yrEl) yrEl.textContent = String(new Date().getFullYear());
    }
  }

  function setupNavigation() {
    const header = document.getElementById('site-header');
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const mobileNav = document.getElementById('mobile-nav');

    if (header) {
      window.addEventListener(
        'scroll',
        () => {
          header.classList.toggle('is-scrolled', window.scrollY > 18);
        },
        { passive: true }
      );
    }

    function toggleMenu(open) {
      if (!mobileNav || !openBtn) return;
      mobileNav.classList.toggle('is-open', open);
      mobileNav.setAttribute('aria-hidden', String(!open));
      openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (openBtn) openBtn.addEventListener('click', () => toggleMenu(true));
    if (closeBtn) closeBtn.addEventListener('click', () => toggleMenu(false));
    if (mobileNav) {
      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => toggleMenu(false));
      });
    }
  }

  function setupScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function renderProgramCard(program) {
    return `
      <article class="program-card" data-category="${program.category}">
        <div>
          <div class="program-card__top">
            <span class="badge badge--maroon">${program.categoryLabel}</span>
            <span class="program-card__code">${program.level}</span>
          </div>
          <h3 class="program-card__title" style="margin-top: 1rem;">${program.title}</h3>
          <p class="program-card__desc">${program.summary}</p>
        </div>
        <div>
          <div class="program-card__meta">
            <div>
              <span class="program-card__meta-label">Duration</span>
              <span class="program-card__meta-val">${program.duration}</span>
            </div>
            <div>
              <span class="program-card__meta-label">Eligibility</span>
              <span class="program-card__meta-val">${program.eligibility.split(' with ')[0]}</span>
            </div>
          </div>
          <div class="program-card__foot" style="margin-top: 1.15rem;">
            <button type="button" class="text-link" style="background:none;border:none;cursor:pointer;padding:0;" data-program-modal="${program.id}">
              Program Details ${ICONS.arrowRight}
            </button>
            <a href="admissions.html?program=${encodeURIComponent(program.title)}#apply" class="btn btn--outline btn--sm">Apply</a>
          </div>
        </div>
      </article>
    `;
  }

  function setupProgramCatalog() {
    const grid = document.getElementById('programs-grid');
    if (!grid || !window.FCPS_DATA) return;

    const programs = window.FCPS_DATA.programs;
    const isHomeFeatured = grid.dataset.mode === 'featured';
    const filterButtons = document.querySelectorAll('[data-filter]');
    const searchInput = document.getElementById('program-search');
    const emptyState = document.getElementById('programs-empty');

    const urlParams = new URLSearchParams(window.location.search);
    let activeCategory = urlParams.get('cat') || 'all';
    let searchTerm = '';

    if (activeCategory !== 'all') {
      filterButtons.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.filter === activeCategory);
      });
    }

    function render() {
      let filtered = programs.filter((prog) => {
        const matchesCat = activeCategory === 'all' || prog.category === activeCategory;
        const q = searchTerm.trim().toLowerCase();
        const matchesQuery =
          !q ||
          prog.title.toLowerCase().includes(q) ||
          prog.summary.toLowerCase().includes(q) ||
          prog.categoryLabel.toLowerCase().includes(q);
        return matchesCat && matchesQuery;
      });

      if (isHomeFeatured && activeCategory === 'all' && !searchTerm.trim()) {
        filtered = filtered.slice(0, 6);
      }

      grid.innerHTML = filtered.map(renderProgramCard).join('');
      if (emptyState) {
        emptyState.style.display = filtered.length === 0 ? 'block' : 'none';
      }
      bindProgramModalButtons();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeCategory = btn.dataset.filter;
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        render();
      });
    }

    render();
  }

  function ensureModalRoot() {
    let backdrop = document.getElementById('fcps-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'fcps-modal-backdrop';
      backdrop.className = 'modal-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.innerHTML = `
        <div class="modal" id="fcps-modal-card">
          <button type="button" class="modal__close" id="fcps-modal-close" aria-label="Close modal">${ICONS.close}</button>
          <div id="fcps-modal-body"></div>
        </div>
      `;
      document.body.appendChild(backdrop);

      const close = () => {
        backdrop.classList.remove('is-open');
        document.body.style.overflow = '';
      };

      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) close();
      });
      document.getElementById('fcps-modal-close').addEventListener('click', close);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop.classList.contains('is-open')) close();
      });
    }
    return backdrop;
  }

  function openModal(htmlContent) {
    const backdrop = ensureModalRoot();
    const body = document.getElementById('fcps-modal-body');
    if (body) body.innerHTML = htmlContent;
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function bindProgramModalButtons() {
    document.querySelectorAll('[data-program-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.programModal;
        const prog = window.FCPS_DATA.programs.find((p) => p.id === id);
        if (!prog) return;

        openModal(`
          <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.85rem;">
            <span class="badge badge--maroon">${prog.categoryLabel}</span>
            <span class="badge badge--gold">${prog.code}</span>
          </div>
          <h2 class="section-title" style="font-size:1.85rem;margin-bottom:0.75rem;">${prog.title}</h2>
          <p style="color:var(--color-text-muted);margin-bottom:1.25rem;">${prog.summary}</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;padding:1rem;background:var(--color-bg);border-radius:8px;margin-bottom:1.35rem;">
            <div>
              <span style="display:block;font-size:0.78rem;color:var(--color-text-subtle);font-weight:600;">DURATION</span>
              <strong>${prog.duration}</strong>
            </div>
            <div>
              <span style="display:block;font-size:0.78rem;color:var(--color-text-subtle);font-weight:600;">ELIGIBILITY</span>
              <strong>${prog.eligibility}</strong>
            </div>
          </div>
          <h3 style="font-size:1rem;font-weight:700;margin-bottom:0.65rem;color:var(--color-primary);">Program Highlights</h3>
          <ul style="display:grid;gap:0.5rem;margin-bottom:1.35rem;">
            ${prog.highlights.map((h) => `<li style="display:flex;gap:0.55rem;align-items:flex-start;font-size:0.93rem;"><span style="color:var(--color-primary);flex-shrink:0;margin-top:2px;">${ICONS.check}</span><span>${h}</span></li>`).join('')}
          </ul>
          <h3 style="font-size:1rem;font-weight:700;margin-bottom:0.6rem;color:var(--color-primary);">Career Pathways</h3>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:1.6rem;">
            ${prog.careers.map((c) => `<span class="badge badge--gold">${c}</span>`).join('')}
          </div>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
            <a href="admissions.html?program=${encodeURIComponent(prog.title)}#apply" class="btn btn--primary">Apply for This Program ${ICONS.arrowRight}</a>
            <a href="contact.html" class="btn btn--outline">Speak With Advisor</a>
          </div>
        `);
      });
    });
  }

  function setupNewsGrid() {
    const newsGrid = document.getElementById('news-grid');
    if (!newsGrid || !window.FCPS_DATA) return;

    newsGrid.innerHTML = window.FCPS_DATA.news
      .map(
        (item) => `
      <article class="news-card">
        <div>
          <div class="news-card__meta">
            <span class="badge badge--gold">${item.category}</span>
            <span>${item.date}</span>
          </div>
          <h3 class="news-card__title" style="margin-top:0.9rem;">${item.title}</h3>
          <p class="news-card__excerpt">${item.excerpt}</p>
        </div>
        <div>
          <button type="button" class="text-link" style="background:none;border:none;cursor:pointer;padding:0;" data-news-modal="${item.id}">
            Read Notice ${ICONS.arrowRight}
          </button>
        </div>
      </article>
    `
      )
      .join('');

    newsGrid.querySelectorAll('[data-news-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = window.FCPS_DATA.news.find((n) => n.id === btn.dataset.newsModal);
        if (!item) return;
        openModal(`
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.85rem;">
            <span class="badge badge--gold">${item.category}</span>
            <span style="font-size:0.85rem;color:var(--color-text-subtle);">${item.date}</span>
          </div>
          <h2 class="section-title" style="font-size:1.75rem;margin-bottom:1rem;">${item.title}</h2>
          <p style="color:var(--color-text);line-height:1.75;margin-bottom:1.5rem;">${item.body}</p>
          <a href="admissions.html#apply" class="btn btn--primary">Proceed to Admissions ${ICONS.arrowRight}</a>
        `);
      });
    });
  }

  function setupForms() {
    // Pre-select program on Admissions page from URL query
    const programSelect = document.getElementById('apply-program');
    if (programSelect) {
      const requested = new URLSearchParams(window.location.search).get('program');
      if (requested) {
        Array.from(programSelect.options).forEach((opt) => {
          if (opt.value === requested || opt.text === requested) {
            programSelect.value = opt.value;
          }
        });
      }
    }

    const admissionForm = document.getElementById('admission-form');
    const admissionStatus = document.getElementById('admission-status');
    if (admissionForm && admissionStatus) {
      admissionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(admissionForm);
        const name = (data.get('fullName') || '').toString().trim();
        const program = (data.get('program') || '').toString().trim();
        const phone = (data.get('phone') || '').toString().trim();
        const refId = 'FCPS-' + Math.floor(100000 + Math.random() * 900000);

        admissionStatus.className = 'form-status form-status--success is-visible';
        admissionStatus.innerHTML = `
          <strong>Application Pre-Registration Submitted (${refId})</strong><br>
          Thank you, <strong>${name}</strong>. Your inquiry for <strong>${program}</strong> has been logged.
          Our Kabal Admissions Office will contact you on <strong>${phone}</strong> within 1 working day for document verification and campus orientation.
        `;
        admissionForm.reset();
        admissionStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }

    const contactForm = document.getElementById('contact-form');
    const contactStatus = document.getElementById('contact-status');
    if (contactForm && contactStatus) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(contactForm);
        const name = (data.get('name') || '').toString().trim();
        contactStatus.className = 'form-status form-status--success is-visible';
        contactStatus.innerHTML = `
          <strong>Message Received</strong><br>
          Thank you, <strong>${name}</strong>. The FCPS Administrative Desk in Kabal, Swat has received your inquiry and will reply shortly.
        `;
        contactForm.reset();
      });
    }

    // Scholarship calculator on Admissions page
    const calcInput = document.getElementById('marks-percentage');
    const calcResult = document.getElementById('scholarship-result');
    if (calcInput && calcResult) {
      const updateScholarship = () => {
        const val = parseFloat(calcInput.value);
        if (Number.isNaN(val) || val < 0 || val > 100) {
          calcResult.innerHTML = 'Enter your Intermediate / Matric percentage (0–100) to view estimated tuition waiver.';
          return;
        }
        if (val >= 90) {
          calcResult.innerHTML = '<strong style="color:var(--color-primary);">100% Merit Tuition Waiver</strong> — Top Academic Distinction Tier (Board/College Merit).';
        } else if (val >= 85) {
          calcResult.innerHTML = '<strong style="color:var(--color-primary);">50% Merit Scholarship</strong> — Chancellor Honor Roll Tier.';
        } else if (val >= 80) {
          calcResult.innerHTML = '<strong style="color:var(--color-primary);">25% Merit Scholarship</strong> — Dean Academic Excellence Tier.';
        } else if (val >= 50) {
          calcResult.innerHTML = 'Eligible for Standard Admission & Need-Based Financial Aid Review.';
        } else {
          calcResult.innerHTML = 'Eligible for Foundation / Category-B Diploma counseling with our Admissions Advisor.';
        }
      };
      calcInput.addEventListener('input', updateScholarship);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectHeaderAndFooter();
    setupNavigation();
    setupScrollReveal();
    setupProgramCatalog();
    setupNewsGrid();
    setupForms();
  });
})();
