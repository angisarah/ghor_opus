/* ═══════════════════════════════════════════════════════════
   shared.js — Generous Hands of Relief (GHOR)
   Loaded on every public page right after the header
   placeholder, so the header renders before first paint.

   • Site header + footer (single source of truth)
   • Theme toggle, mobile nav, scroll reveal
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
    privacyUrl: '',           // e.g. 'privacy.html' — the footer link appears once this is set
    termsUrl: '',             // e.g. 'terms.html'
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

  // ── Language: English / Amharic / Tigrinya ───────────────
  // Pages are written in English. theme-init.js sets <html lang>; for am/ti, i18n.js
  // supplies a dictionary keyed by the English text, and translate() swaps matching text
  // nodes and attributes after rendering. Text without a translation (for example stories
  // added in the admin) simply stays in English. Strings built in JS go through t().
  // Add ?i18n=missing to a URL to list untranslated strings in the console.
  const LANGS = [
    { code: 'en', short: 'EN', name: 'English' },
    { code: 'am', short: 'አማ', name: 'አማርኛ' },
    { code: 'ti', short: 'ትግ', name: 'ትግርኛ' }
  ];
  const LANG = (LANGS.find(l => l.code === document.documentElement.lang) || LANGS[0]).code;
  const DICT = (LANG !== 'en' && window.GHOR_I18N && window.GHOR_I18N[LANG]) || null;
  const I18N_DEBUG = /[?&]i18n=missing(&|$)/.test(location.search);
  const missing = new Set();
  const norm = s => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  function lookup(key) {
    if (!DICT || !key) return null;
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    if (I18N_DEBUG && /[A-Za-z]/.test(key)) missing.add(key);
    return null;
  }

  /** Translate a UI string. {name} placeholders are filled from vars (after translating). */
  function t(text, vars) {
    const v = lookup(norm(text));
    let out = v == null ? String(text == null ? '' : text) : v;
    if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
    return out;
  }

  const I18N_SKIP = 'script,style,svg,textarea,code,[translate="no"],[data-i18n-html]';
  const I18N_ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];

  /** Translate every text node and attribute under root that has a dictionary entry. */
  function translate(root) {
    if (!DICT || !root) return;
    // Elements whose sentence contains inline markup are translated whole (sanitized HTML).
    root.querySelectorAll('[data-i18n-html]').forEach(el => {
      const v = lookup(norm(el.textContent));
      if (v != null) el.innerHTML = sanitizeHtml(v);
    });
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.parentElement && n.parentElement.closest(I18N_SKIP)
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const v = lookup(norm(n.nodeValue));
      if (v == null) return;
      // keep the surrounding spaces; an empty translation removes the fragment entirely
      n.nodeValue = v === '' ? '' : n.nodeValue.match(/^\s*/)[0] + v + n.nodeValue.match(/\s*$/)[0];
    });
    root.querySelectorAll(I18N_ATTRS.map(a => '[' + a + ']').join(',')).forEach(el => {
      if (el.closest('[translate="no"]')) return;
      I18N_ATTRS.forEach(a => {
        const v = el.hasAttribute(a) ? lookup(norm(el.getAttribute(a))) : null;
        if (v) el.setAttribute(a, v);
      });
    });
  }

  function langSwitchHtml() {
    const cur = LANGS.find(l => l.code === LANG);
    return `
      <div class="lang-switch">
        <button type="button" class="lang-btn" aria-expanded="false" aria-controls="langMenu" title="Language">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>
          <span lang="${cur.code}" translate="no">${cur.short}</span><span class="visually-hidden">Language</span>
        </button>
        <ul class="lang-menu" id="langMenu" translate="no" hidden>
          ${LANGS.map(l => `<li><button type="button" data-lang="${l.code}" lang="${l.code}"${l.code === LANG ? ' aria-current="true"' : ''}>${l.name}</button></li>`).join('')}
        </ul>
      </div>`;
  }

  function setLanguage(code) {
    if (code === LANG || !LANGS.some(l => l.code === code)) return;
    store('lang', code);
    const url = new URL(location.href);
    // ?lang= wins over the saved choice, so drop it — or use it if storage is unavailable
    if (read('lang') === code) url.searchParams.delete('lang');
    else url.searchParams.set('lang', code);
    history.replaceState(null, '', url);
    location.reload();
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
      href: 'stories.html', label: 'Events and Stories', items: [
        ['stories.html', 'All Stories'], ['stories.html?type=story', 'Stories'],
        ['stories.html?type=event', 'Events'], ['stories.html?type=emergency', 'Emergencies']]
    },
    { href: 'who-we-are.html#contact', label: 'Contact us' },
    // {
    //   href: 'get-involved.html', label: 'Get Involved', items: [
    //     ['get-involved.html#donate', 'Donate'], ['get-involved.html#ways', 'Ways to Give'],
    //     ['get-involved.html#more', 'Volunteer & Partner']]
    // }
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
          <nav class="tb-links" aria-label="Utility"><a href="get-involved.html#more">Work With Us</a></nav>
          <a href="${SITE.phoneHref}">Call us: ${SITE.phone}</a>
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
        ${langSwitchHtml()}
        <button type="button" class="theme-toggle" role="switch" aria-label="Dark mode">
          <span class="tt-icon" aria-hidden="true">☀️</span><span class="tt-icon" aria-hidden="true">🌙</span><span class="tt-thumb" aria-hidden="true"></span>
        </button>
        <button type="button" class="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileNav"><span></span><span></span><span></span></button>
      </div>
      <nav class="mobile-nav" id="mobileNav" aria-label="Mobile">
        <a href="index.html">Home</a>
        ${NAV.map(n => `<a href="${n.href}">${n.label}</a>`).join('')}
        <a href="get-involved.html#donate" class="btn btn--primary">${SITE.donateUrl ? 'Donate now' : 'Donate by email'}</a>
      </nav>`;
  }

  function footerHtml() {
    const legal = [[SITE.privacyUrl, 'Privacy Policy'], [SITE.termsUrl, 'Terms']]
      .filter(([url]) => url).map(([url, label]) => `<a href="${esc(safeUrl(url))}">${label}</a>`).join('');
    return `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="images/ghof 150x50 all white svg.svg" alt="${SITE.name}" width="162" height="54" loading="lazy">
            <p>A community-led humanitarian organization in Tigray, Ethiopia — restoring hope through helping hands.</p>
            <div class="socials">
              <a href="https://web.facebook.com/profile.php?id=61590722670297" aria-label="Facebook">f</a>
              
              <a href="https://www.linkedin.com/company/generous-hands-of-relief" aria-label="LinkedIn">in</a>
            </div>
          </div>
          <div class="footer-col">
            <h3>Get Involved</h3>
            <ul>
              <li><a href="get-involved.html#donate">Donate</a></li>
              <li><a href="get-involved.html#ways">Give Monthly</a></li>
              <li><a href="get-involved.html#more">Volunteer</a></li>
              <li><a href="get-involved.html#more">Partner With Us</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h3>Organization</h3>
            <ul>
              <li><a href="who-we-are.html">Who We Are</a></li>
              <li><a href="what-we-do.html">What We Do</a></li>
              <li><a href="where-we-work.html">Where We Work</a></li>
              <li><a href="stories.html">Events and Stories</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h3>Contact</h3>
            <ul>
              <li>${esc(SITE.address)}</li>
              <li><a href="${SITE.phoneHref}">${SITE.phone}</a></li>
              <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="footer-privacy">We use only essential browser storage (for example, to remember your light/dark preference and language). No tracking cookies.</p>
          <div>© ${new Date().getFullYear()} ${SITE.name}. <span>All rights reserved.</span></div>
          ${legal ? `<nav aria-label="Legal">${legal}</nav>` : ''}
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
      btn.title = t(theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  function store(key, value) {
    try { value == null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }

  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  // ── Render header immediately (script sits right after the placeholder) ──
  const header = document.getElementById('site-header');
  if (header) {
    header.className = 'site-header';
    header.innerHTML = headerHtml();
    translate(header);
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
    const setMenuOpen = open => {
      mobile.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', t(open ? 'Close menu' : 'Open menu'));
      syncSolid();
    };
    burger.addEventListener('click', () => setMenuOpen(!mobile.classList.contains('open')));
    // Links to a section of the current page don't reload it, so close the menu here
    mobile.addEventListener('click', e => { if (e.target.closest('a')) setMenuOpen(false); });

    // Language menu (a disclosure: button + list)
    const langBtn = header.querySelector('.lang-btn');
    const langMenu = header.querySelector('#langMenu');
    const setLangOpen = open => {
      langMenu.hidden = !open;
      langBtn.setAttribute('aria-expanded', String(open));
    };
    langBtn.addEventListener('click', () => setLangOpen(langMenu.hidden));
    langMenu.addEventListener('click', e => {
      const b = e.target.closest('[data-lang]');
      if (b) { setLangOpen(false); setLanguage(b.dataset.lang); }
    });
    document.addEventListener('click', e => { if (!e.target.closest('.lang-switch')) setLangOpen(false); });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (!langMenu.hidden) { setLangOpen(false); langBtn.focus(); }
      else if (mobile.classList.contains('open')) { setMenuOpen(false); burger.focus(); }
    });
  }

  // ── Everything that needs the full page ──────────────────
  function onReady() {
    // With an online giving page set, donating no longer goes through email
    if (SITE.donateUrl) document.querySelectorAll('[data-donate]').forEach(el => { el.textContent = 'Donate now'; });

    const footer = document.getElementById('site-footer');
    if (footer) {
      footer.className = 'site-footer';
      footer.innerHTML = footerHtml();
    }

    // Newsletter forms
    document.querySelectorAll('form[data-newsletter]').forEach(form => {
      const note = form.querySelector('.form-note');
      const field = form.elements.email;
      const hint = SITE.newsletterEndpoint ? '' : t('This opens your email app to send us your request.');
      note.textContent = hint;
      note.id = note.id || 'newsletterNote';
      field.setAttribute('aria-describedby', note.id);
      field.addEventListener('input', () => {
        if (!field.hasAttribute('aria-invalid')) return;
        field.removeAttribute('aria-invalid');
        note.textContent = hint;
        note.className = 'form-note';
      });
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const data = new FormData(form);
        if (data.get('website')) return; // honeypot field filled → bot
        const email = String(data.get('email') || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          note.textContent = t(email ? 'Check the email address, for example name@example.com.' : 'Enter your email address.');
          note.className = 'form-note err';
          field.setAttribute('aria-invalid', 'true');
          field.focus();
          return;
        }
        if (SITE.newsletterEndpoint) {
          try {
            const res = await fetch(SITE.newsletterEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
            if (!res.ok) throw new Error(res.status);
            form.reset();
            note.textContent = t('Thank you — you are subscribed.');
            note.className = 'form-note ok';
          } catch (err) {
            note.textContent = t('Sorry, something went wrong. Please email us instead.');
            note.className = 'form-note err';
          }
        } else {
          note.textContent = t('Your email app should open now. If it does not, write to {email}.', { email: SITE.email });
          note.className = 'form-note';
          location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Newsletter sign-up') +
            '&body=' + encodeURIComponent('Please add me to the Generous Hands of Relief updates list.\n\nEmail: ' + email);
        }
      });
    });

    // Translate everything rendered so far (page scripts have run by now), then show the page.
    translate(document.body);
    // Page titles: the whole title, else its first part ("Who We Are · Generous Hands of Relief")
    const parts = document.title.split(' · ');
    const whole = lookup(norm(document.title));
    const head = !whole && parts.length > 1 ? lookup(norm(parts[0])) : null;
    if (whole) document.title = whole;
    else if (head) document.title = [head, ...parts.slice(1)].join(' · ');
    const desc = document.querySelector('meta[name="description"]');
    const descT = desc && lookup(norm(desc.content));
    if (descT) desc.content = descT;
    document.documentElement.classList.remove('i18n-pending');
    if (I18N_DEBUG && DICT) console.info('[i18n] missing ' + LANG + ' translations:', JSON.stringify([...missing], null, 1));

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
    const enOnly = LANG === 'en' ? '' : ' lang="en"'; // stories are written in English
    const img = safeUrl(firstImage(s), '');
    return `
      <article class="card reveal">
        <div class="card-media">
          ${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ''}
          ${s.label ? `<span class="card-badge">${esc(t(s.label))}</span>` : ''}
        </div>
        <div class="card-body">
          <div class="card-meta">${s.date ? `<span>${esc(s.date)}</span>` : ''}${s.location ? `<span>${esc(s.location)}</span>` : ''}</div>
          <h3 class="card-title"${enOnly}><a class="card-stretch" href="${esc(storyUrl(s.id))}">${esc(s.title)}</a></h3>
          <p class="card-text"${enOnly}>${esc(s.excerpt || s.subtitle || '')}</p>
          <span class="card-cta">${esc(t('Read story'))} <span class="arrow" aria-hidden="true">→</span></span>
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
          <span class="card-cta">${esc(t('Learn more'))} <span class="arrow" aria-hidden="true">→</span></span>
        </div>
      </article>`;
  }

  window.GHOR = {
    SITE, LANG, t, translate, esc, safeUrl, safeColor, sanitizeHtml, reveal,
    stories, programs, storyUrl, programUrl, storyCard, programCard, firstImage
  };
})();
