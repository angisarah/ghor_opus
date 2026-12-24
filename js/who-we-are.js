// who-we-are.html — marks the section being read in the sticky section menu.
(function () {
  'use strict';
  const row = document.querySelector('.subnav .chips');
  const links = [...row.querySelectorAll('a[href^="#"]')];
  const sections = links.map(a => document.getElementById(a.hash.slice(1)));
  let current = null;

  function sync() {
    const line = document.querySelector('.subnav').getBoundingClientRect().bottom + 80;
    let active = null;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= line) active = links[i]; });
    if (active === current) return;
    if (current) current.removeAttribute('aria-current');
    current = active;
    if (!current) return;
    current.setAttribute('aria-current', 'true');
    // keep it visible in the row on phones, without moving the page
    const r = row.getBoundingClientRect();
    const c = current.getBoundingClientRect();
    row.scrollLeft += c.left + c.width / 2 - (r.left + r.width / 2);
  }

  let queued = false;
  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; sync(); });
  }, { passive: true });
  sync();
})();
