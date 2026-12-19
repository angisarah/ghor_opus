/* ═══════════════════════════════════════════════════════════
   shared.js — Generous Hands of Relief (GHOR)
   Loaded on every public page right after the header
   placeholder, so the header renders before first paint.

   • Site header + footer (single source of truth)
   • Theme toggle, mobile nav, cookie notice, scroll reveal
   • GHOR.* helpers: HTML escaping, URL / HTML sanitising and
     data lookups used by the page scripts in /js
═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  // ── Site settings ─────────────────────────────────────────
  const SITE = {
    name: 'Generous Hands of Relief',
    phone: '+251 989 270 024',
    phoneHref: 'tel:+251989270024',
    email: 'info@generoushandsofrelief.org',
    address: 'Kebele 17, Hadinet sub-city, Salem Building, Mekelle, Tigray, Ethiopia',
    // Newsletter: put a form endpoint here (e.g. Formspree) to collect sign-ups.
    // Left empty, the form opens the visitor's email app addressed to SITE.email.
    newsletterEndpoint: '',
    // Donations: put your online giving page here (PayPal, GoFundMe, Givebutter…).
    // Left empty, the donate form opens an email pledge to SITE.email.
    donateUrl: ''
  };

  // ── Security helpers ─────────────────────────────────────
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' };

  /** Escape text for safe use inside HTML text or quoted attributes. */
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"'`]/g, c => ESC[c]);
  }

  /** Allow only http(s), mailto, tel and same-site relative URLs. */
  function safeUrl(value, fallback = '#') {
    const url = String(value == null ? '' : value).trim();
    if (!url) return fallback;
    if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('//')) return fallback; // javascript:, data:, etc.
    return url;
  }

  /** Allow only plain colours / gradients in style values. */
  function safeColor(value, fallback = 'var(--band)') {
    const v = String(value == null ? '' : value).trim();
    return /^[#a-z0-9(),.%\s-]+$/i.test(v) && !/url|expression|var\s*\(/i.test(v) ? v : fallback;
  }

  const ALLOWED_TAGS = new Set(['P', 'H2', 'H3', 'H4', 'UL', 'OL', 'LI', 'STRONG', 'EM', 'B', 'I', 'U', 'A', 'BR',
    'BLOCKQUOTE', 'CITE', 'DIV', 'SPAN', 'FIGURE', 'FIGCAPTION', 'IMG', 'HR']);
  const DROP_WITH_CONTENT = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'TEMPLATE', 'NOSCRIPT',
    'SVG', 'MATH', 'FORM', 'INPUT', 'BUTTON', 'TEXTAREA', 'SELECT', 'LINK', 'META', 'BASE']);
  const ALLOWED_CLASSES = new Set(['pull-quote', 'callout', 'lead']);

  /** Keep only a safe subset of HTML (used for story/program section bodies). */
  function sanitizeHtml(html) {
    const doc = new DOMParser().parseFromString('<body>' + String(html || '') + '</body>', 'text/html');
    (function clean(node) {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === Node.COMMENT_NODE) return child.remove();
        if (child.nodeType !== Node.ELEMENT_NODE) return;
        const tag = child.tagName;
        if (DROP_WITH_CONTENT.has(tag)) return child.remove();
        if (!ALLOWED_TAGS.has(tag)) {
          clean(child);
          child.replaceWith(...child.childNodes);
          return;
        }
        [...child.attributes].forEach(attr => {
          const name = attr.name.toLowerCase();
          const keep =
            (name === 'href' && tag === 'A') ||
            ((name === 'src' || name === 'alt') && tag === 'IMG') ||
            name === 'class';
          if (!keep) child.removeAttribute(attr.name);
        });
        if (child.hasAttribute('class')) {
          const cls = child.getAttribute('class').split(/\s+/).filter(c => ALLOWED_CLASSES.has(c));
          cls.length ? child.setAttribute('class', cls.join(' ')) : child.removeAttribute('class');
        }
        if (tag === 'A') {
          child.setAttribute('href', safeUrl(child.getAttribute('href')));
          if (/^https?:/i.test(child.getAttribute('href'))) {
            child.setAttribute('target', '_blank');
            child.setAttribute('rel', 'noopener noreferrer');
          }
        }
        if (tag === 'IMG') {
          child.setAttribute('src', safeUrl(child.getAttribute('src'), ''));
          child.setAttribute('loading', 'lazy');
        }
        clean(child);
      });
    })(doc.body);
    return doc.body.innerHTML;
  }

  // ── Data helpers ─────────────────────────────────────────
  const stories = () => (Array.isArray(window.STORIES_DATA) ? window.STORIES_DATA : []);
  const programs = () => (Array.isArray(window.PROGRAMS_DATA) ? window.PROGRAMS_DATA : []);
  const storyUrl = id => 'emergency-detail.html?id=' + encodeURIComponent(id);
  const programUrl = id => 'emergency-detail2.html?id=' + encodeURIComponent(id);

  // ── Layout templates ─────────────────────────────────────
  const NAV = [
    {
      href: 'who-we-are.html', label: 'Who We Are', items: [
        ['who-we-are.html#mission', 'Our Mission'], ['who-we-are.html#history', 'Our Journey'],
        ['who-we-are.html#leadership', 'Leadership'], ['who-we-are.html#values', 'Values & Principles'],
        ['who-we-are.html#faqs', 'FAQs'], ['who-we-are.html#contact', 'Contact Us']]
    },
    {
      href: 'what-we-do.html', label: 'What We Do', items: [
        ['what-we-do.html#approach', 'Our Approach'], ['what-we-do.html#programs', 'Our Programs']]
    },
    { href: 'where-we-work.html', label: 'Where We Work' },
    {
      href: 'stories.html', label: 'Stories & News', items: [
        ['stories.html', 'All Stories'], ['stories.html?type=story', 'Stories'],
        ['stories.html?type=event', 'Events'], ['stories.html?type=emergency', 'Emergencies']]
    },
    {
      href: 'get-involved.html', label: 'Get Involved', items: [
        ['get-involved.html#donate', 'Donate'], ['get-involved.html#ways', 'Ways to Give'],
        ['get-involved.html#more', 'Volunteer & Partner']]
    }
  ];

  function headerHtml() {
    const page = location.pathname.split('/').pop() || 'index.html';
    const nav = NAV.map(n => `
      <div class="nav-item">
        <a class="nav-link${n.href === page ? ' active' : ''}" href="${n.href}"${n.href === page ? ' aria-current="page"' : ''}>${n.label}</a>
        ${n.items ? `<div class="dropdown">${n.items.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</div>` : ''}
      </div>`).join('');
    return `
      <a class="skip-link" href="#main">Skip to content</a>
      <div class="top-bar">
        <div class="container">
          <nav class="tb-links" aria-label="Utility"><a href="get-involved.html#more">Work With Us</a><a href="stories.html">Media Center</a></nav>
          <a href="${SITE.phoneHref}">Hotline: ${SITE.phone}</a>
        </div>
      </div>
      <div class="container header-inner">
        <a href="index.html" class="logo-wrap" aria-label="${SITE.name} — home">
          <img class="logo-color" src="images/ghof 150x50.svg" alt="${SITE.name}" width="150" height="50">
          <img class="logo-white" src="images/ghof 150x50 all white svg.svg" alt="" width="150" height="50" loading="lazy">
        </a>
        <nav class="main-nav" aria-label="Main">
          ${nav}
          <a href="get-involved.html#donate" class="btn btn--primary btn--sm nav-cta">Donate</a>
        </nav>
        <button type="button" class="theme-toggle" role="switch" aria-label="Dark mode">
          <span class="tt-icon" aria-hidden="true">☀️</span><span class="tt-icon" aria-hidden="true">🌙</span><span class="tt-thumb" aria-hidden="true"></span>
        </button>
        <button type="button" class="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileNav"><span></span><span></span><span></span></button>
      </div>
      <nav class="mobile-nav" id="mobileNav" aria-label="Mobile">
        <a href="index.html">Home</a>
        ${NAV.map(n => `<a href="${n.href}">${n.label}</a>`).join('')}
        <a href="get-involved.html#donate" class="btn btn--primary">Donate now</a>
      </nav>`;
  }

  function footerHtml() {
    return `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="images/ghof 150x50 all white svg.svg" alt="${SITE.name}" width="162" height="54" loading="lazy">
            <p>A community-led humanitarian organization in Tigray, Ethiopia — restoring hope through helping hands.</p>
            <div class="socials">
              <a href="#" aria-label="Facebook">f</a><a href="#" aria-label="X (Twitter)">𝕏</a>
              <a href="#" aria-label="Instagram">◎</a><a href="#" aria-label="LinkedIn">in</a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Get Involved</h4>
            <ul>
              <li><a href="get-involved.html#donate">Donate</a></li>
              <li><a href="get-involved.html#ways">Give Monthly</a></li>
              <li><a href="get-involved.html#more">Volunteer</a></li>
              <li><a href="get-involved.html#more">Partner With Us</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Organization</h4>
            <ul>
              <li><a href="who-we-are.html">Who We Are</a></li>
              <li><a href="what-we-do.html">What We Do</a></li>
              <li><a href="where-we-work.html">Where We Work</a></li>
              <li><a href="stories.html">Stories & News</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>${esc(SITE.address)}</li>
              <li><a href="${SITE.phoneHref}">${SITE.phone}</a></li>
              <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</div>
          <nav aria-label="Legal"><a href="#">Privacy Policy</a><a href="#">Terms</a></nav>
        </div>
      </div>`;
  }

  // ── Theme ────────────────────────────────────────────────
  const THEME_KEY = 'theme';
  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  function applyTheme(theme) {
    if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.setAttribute('aria-checked', String(theme === 'dark'));
      btn.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    });
  }

  function store(key, value) {
    try { value == null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }

  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = e => { if (!read(THEME_KEY)) applyTheme(e.matches ? 'dark' : 'light'); };
    mq.addEventListener ? mq.addEventListener('change', follow) : mq.addListener(follow);
  }

  // ── Render header immediately (script sits right after the placeholder) ──
  const header = document.getElementById('site-header');
  if (header) {
    header.className = 'site-header';
    header.innerHTML = headerHtml();
    applyTheme(isDark() ? 'dark' : 'light');
    header.querySelector('.theme-toggle').addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      store(THEME_KEY, next);
      applyTheme(next);
    });
    const burger = header.querySelector('.hamburger');
    const mobile = header.querySelector('#mobileNav');
    // Pages with a full-bleed hero (<body class="has-hero">): the header floats transparently
    // over the hero and turns solid once the page scrolls or the mobile menu opens.
    const overHero = document.body.classList.contains('has-hero');
    const syncSolid = () => {
      if (overHero) header.classList.toggle('is-solid', window.scrollY > 24 || mobile.classList.contains('open'));
    };
    if (overHero) {
      window.addEventListener('scroll', syncSolid, { passive: true });
      syncSolid();
    }
    burger.addEventListener('click', () => {
      const open = mobile.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      syncSolid();
    });
  }

  // ── Everything that needs the full page ──────────────────
  function onReady() {
    const footer = document.getElementById('site-footer');
    if (footer) {
      footer.className = 'site-footer';
      footer.innerHTML = footerHtml();
    }

    // Cookie notice (remembered once dismissed)
    if (!read('cookieNotice')) {
      const banner = document.createElement('div');
      banner.className = 'cookie-banner';
      banner.setAttribute('role', 'region');
      banner.setAttribute('aria-label', 'Cookie notice');
      banner.innerHTML = '<span>We use only essential browser storage (for example, to remember your light/dark preference). No tracking cookies.</span>' +
        '<button type="button" class="btn btn--primary btn--sm">Got it</button>';
      banner.querySelector('button').addEventListener('click', () => {
        store('cookieNotice', '1');
        banner.remove();
      });
      document.body.appendChild(banner);
    }

    // Newsletter forms
    document.querySelectorAll('form[data-newsletter]').forEach(form => {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const note = form.querySelector('.form-note');
        const data = new FormData(form);
        if (data.get('website')) return; // honeypot field filled → bot
        const email = String(data.get('email') || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          note.textContent = 'Please enter a valid email address.';
          note.className = 'form-note';
          return;
        }
        if (SITE.newsletterEndpoint) {
          try {
            const res = await fetch(SITE.newsletterEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
            if (!res.ok) throw new Error(res.status);
            form.reset();
            note.textContent = 'Thank you — you are subscribed.';
            note.className = 'form-note ok';
          } catch (err) {
            note.textContent = 'Sorry, something went wrong. Please email us instead.';
            note.className = 'form-note';
          }
        } else {
          const name = [data.get('first'), data.get('last')].filter(Boolean).join(' ').slice(0, 80);
          location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Newsletter sign-up') +
            '&body=' + encodeURIComponent('Please add me to the GHOR updates list.\n\nName: ' + name + '\nEmail: ' + email);
        }
      });
    });

    reveal();
  }

  // Card spotlight follows the pointer
  document.addEventListener('pointermove', e => {
    const card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady);
  else onReady();

  // ── Scroll reveal (call GHOR.reveal(el) after rendering new .reveal items) ──
  var io = null; // var: may be used before this line runs
  function reveal(root) {
    const items = (root || document).querySelectorAll('.reveal:not(.visible)');
    if (!('IntersectionObserver' in window)) return items.forEach(el => el.classList.add('visible'));
    io = io || new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el, i) => {
      if (root) el.style.setProperty('--d', (i % 4) * 0.08 + 's');
      io.observe(el);
    });
  }

  // ── Card templates (all values escaped) ──────────────────
  const firstImage = item => item.image || (item.images && item.images[0] && item.images[0].src) || '';

  function storyCard(s) {
    const img = safeUrl(firstImage(s), '');
    return `
      <article class="card reveal">
        <div class="card-media">
          ${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ''}
          ${s.label ? `<span class="card-badge">${esc(s.label)}</span>` : ''}
        </div>
        <div class="card-body">
          <div class="card-meta">${s.date ? `<span>${esc(s.date)}</span>` : ''}${s.location ? `<span>${esc(s.location)}</span>` : ''}</div>
          <h3 class="card-title"><a class="card-stretch" href="${esc(storyUrl(s.id))}">${esc(s.title)}</a></h3>
          <p class="card-text">${esc(s.excerpt || s.subtitle || '')}</p>
          <span class="card-cta">Read story <span class="arrow" aria-hidden="true">→</span></span>
        </div>
      </article>`;
  }

  function programCard(p) {
    return `
      <article class="card reveal">
        <div class="card-body">
          <span class="card-icon" aria-hidden="true">${esc(p.icon || '✦')}</span>
          <h3 class="card-title"><a class="card-stretch" href="${esc(programUrl(p.id))}">${esc(p.title)}</a></h3>
          <p class="card-text">${esc(p.summary || p.intro || '')}</p>
          <span class="card-cta">Learn more <span class="arrow" aria-hidden="true">→</span></span>
        </div>
      </article>`;
  }

  window.GHOR = {
    SITE, esc, safeUrl, safeColor, sanitizeHtml, reveal,
    stories, programs, storyUrl, programUrl, storyCard, programCard, firstImage
  };
})();
