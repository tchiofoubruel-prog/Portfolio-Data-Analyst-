/* =========================================================
   Bruel Tchiofouo Yemelo — Portfolio V2
   Extracted + fixed from the original inline <script>.

   Fixes vs. the original:
   1. setLang() now updates <html lang="..."> too (WCAG 3.1.1 —
      the original swapped visible text but never told assistive
      tech or the browser the document language had changed).
   2. Toggle buttons (lang pill, project filters) now use
      aria-pressed instead of a bare CSS class, so screen readers
      announce the current state.
   3. Mobile nav manages focus: opening moves focus to the close
      button, closing returns it to the burger button, and Escape
      closes it — none of that existed before.
   4. The contact form no longer fakes a "message sent" state with
      no actual send. GitHub Pages has no backend, so this now
      opens a pre-filled mailto: link (guaranteed to work with zero
      third-party setup). See the FORMSPREE block below if you'd
      rather wire up a real in-page form submission later.
   ========================================================= */

(function () {
  'use strict';

  const TITLES = {
    fr: 'Bruel Tchiofouo Yemelo — Économiste, Ingénieur de projet & Data Scientist',
    en: 'Bruel Tchiofouo Yemelo — Economist, Project Engineer & Data Scientist'
  };

  /* ── LANG ──────────────────────────────────────────── */
  let lang = localStorage.getItem('lang') || 'fr';

  function setLang(l) {
    lang = l;
    localStorage.setItem('lang', l);
    document.documentElement.lang = l; // was missing entirely in v1

    document.querySelectorAll('.lang-btn').forEach(b => {
      const isActive = b.dataset.lang === l;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('[data-fr]').forEach(el => {
      const t = l === 'fr' ? el.dataset.fr : el.dataset.en;
      if (!t) return;
      if (el.hasAttribute('data-html')) el.innerHTML = t;
      else el.textContent = t;
    });

    document.querySelectorAll('[data-fr-ph]').forEach(el => {
      el.placeholder = l === 'fr' ? el.dataset.frPh : el.dataset.enPh;
    });

    // Re-run the project filter's "no results" label + doc title in the new language
    const activeFilterBtn = document.querySelector('.pf-btn[aria-pressed="true"]');
    if (activeFilterBtn) applyFilter(activeFilterBtn.dataset.filter);
    document.title = TITLES[l];
  }
  window.setLang = setLang;
  if (lang === 'en') setLang('en'); else document.documentElement.lang = 'fr';

  /* ── MOBILE NAV (with focus management) ────────────── */
  const mobileNav = document.getElementById('mobileNav');
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileClose = document.getElementById('mobileClose');

  function toggleMobile(forceOpen) {
    const willOpen = forceOpen !== undefined ? forceOpen : !mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open', willOpen);
    burgerBtn.setAttribute('aria-expanded', String(willOpen));
    mobileNav.setAttribute('aria-hidden', String(!willOpen));
    if (willOpen) {
      mobileClose && mobileClose.focus();
    } else {
      burgerBtn.focus();
    }
  }
  window.toggleMobile = toggleMobile;

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      toggleMobile(false);
    }
  });

  // If the viewport is widened past the mobile breakpoint while the
  // overlay is open (window resize, device rotation, DevTools toggle),
  // force it closed — otherwise the full-screen overlay stays up and
  // silently blocks every click on the desktop layout underneath it.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      burgerBtn.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    }
  });

  /* ── INTERSECTION OBSERVER (scroll reveal) ─────────── */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

  /* ── PROJECT FILTER ────────────────────────────────── */
  function applyFilter(filter) {
    document.querySelectorAll('.project-item').forEach(item => {
      const tags = item.dataset.tags || '';
      item.classList.toggle('hidden', filter !== 'all' && !tags.includes(filter));
    });
  }
  document.querySelectorAll('.pf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pf-btn').forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      applyFilter(btn.dataset.filter);
    });
  });

  /* ── CONTACT FORM ──────────────────────────────────── */
  // GitHub Pages serves static files only — there is no server to
  // receive a POST. The original form called a fake sendForm() that
  // always displayed "message sent" even though nothing was
  // transmitted anywhere. That is a real, user-facing deception and
  // has been replaced with a working mechanism: a mailto: link
  // pre-filled with the visitor's input, which opens their own email
  // client. It requires no account, no API key, and no deployment step.
  //
  // FORMSPREE UPGRADE (optional, ~5 minutes):
  // 1. Create a free form at https://formspree.io (no code).
  // 2. Replace the body of sendForm() below with:
  //      fetch('https://formspree.io/f/YOUR_FORM_ID', {
  //        method: 'POST',
  //        headers: { 'Accept': 'application/json' },
  //        body: new FormData(document.getElementById('contactForm'))
  //      }).then(r => { if (r.ok) showSent(); else showError(); });
  //    This keeps the visitor on-page instead of opening their mail app.
  function sendForm(e) {
    if (e) e.preventDefault();
    const btn = document.getElementById('fBtn');
    const errEl = document.getElementById('fError');
    const nameEl = document.getElementById('fName');
    const emailEl = document.getElementById('fEmail');
    const msgEl = document.getElementById('fMsg');
    const n = nameEl.value.trim();
    const em = emailEl.value.trim();
    const m = msgEl.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);

    if (!n || !em || !m || !emailOk) {
      btn.classList.add('err');
      btn.textContent = lang === 'fr' ? 'Vérifiez les champs' : 'Check the fields';
      errEl.textContent = lang === 'fr'
        ? 'Merci de renseigner votre nom, un email valide et un message.'
        : 'Please provide your name, a valid email, and a message.';
      errEl.classList.add('show');
      setTimeout(() => {
        btn.classList.remove('err');
        btn.textContent = lang === 'fr' ? 'Envoyer le message' : 'Send message';
      }, 2400);
      return;
    }
    errEl.classList.remove('show');

    const subject = encodeURIComponent(
      lang === 'fr' ? `Contact portfolio — ${n}` : `Portfolio contact — ${n}`
    );
    const body = encodeURIComponent(
      `${m}\n\n—\n${lang === 'fr' ? 'De' : 'From'}: ${n} (${em})`
    );
    const mailto = `mailto:tchiofoubruel@gmail.com?subject=${subject}&body=${body}`;

    btn.classList.add('ok');
    btn.textContent = lang === 'fr' ? '✓ Ouverture de votre client email…' : '✓ Opening your email client…';
    window.location.href = mailto;

    setTimeout(() => {
      btn.classList.remove('ok');
      btn.textContent = lang === 'fr' ? 'Envoyer le message' : 'Send message';
    }, 4000);
  }
  window.sendForm = sendForm;

  const contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.addEventListener('submit', sendForm);
})();
