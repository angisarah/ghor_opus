// index.html — renders latest stories & programs from the data files,
// and wires the hero slideshow and the contact details.
(function () {
  'use strict';
  const { SITE, t, esc, stories, programs, storyCard, programCard, reveal } = window.GHOR;

  // With an online giving page set, donating no longer goes through email
  if (SITE.donateUrl) document.querySelectorAll('[data-email-pledge]').forEach(el => el.remove());

  // Programs + stories sections
  const progEl = document.getElementById('homePrograms');
  progEl.innerHTML = programs().slice(0, 4).map(programCard).join('');
  document.getElementById('allPrograms').textContent = t('See all {n} programs', { n: programs().length });
  const storyEl = document.getElementById('homeStories');
  storyEl.innerHTML = stories().slice(0, 3).map(storyCard).join('');
  reveal(progEl);
  reveal(storyEl);

  // Hero slideshow: slowly cross-fade between the two photos. The second one is only
  // loaded on wide screens, without Data Saver, a slow connection or reduced motion.
  const SLIDE_MS = 8000; // time between fades (the fade itself is 2.5s, in index.html)
  const slide = document.getElementById('heroSlide');
  const toggle = document.getElementById('heroToggle');
  const conn = navigator.connection || {};
  const reducedMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = matchMedia('(min-width: 961px)').matches; // on phones the copy sits on the photo
  const caption = document.getElementById('heroCaption');
  let timer = null;
  const setPlaying = playing => {
    clearInterval(timer);
    timer = playing ? setInterval(() => caption.classList.toggle('is-away', slide.classList.toggle('is-visible')), SLIDE_MS) : null;
    toggle.toggleAttribute('data-playing', playing);
    toggle.setAttribute('aria-label', t(playing ? 'Pause background slideshow' : 'Play background slideshow'));
  };
  if (wide && !reducedMotion && !conn.saveData && !/(^|-)2g$/.test(conn.effectiveType || '')) {
    slide.addEventListener('load', () => {
      setPlaying(true);
      toggle.hidden = false;
      toggle.addEventListener('click', () => setPlaying(!timer));
    }, { once: true });
    const load = () => { slide.src = slide.dataset.src; };
    if (document.readyState === 'complete') load();
    else window.addEventListener('load', load, { once: true });
  }

  // Contact details (kept in SITE, in shared.js)
  document.getElementById('homeContact').innerHTML = [
    [t('Email us'), `<a href="mailto:${esc(SITE.email)}" translate="no">${esc(SITE.email)}</a>`],
    [t('Call us'), `<a href="${esc(SITE.phoneHref)}" translate="no">${esc(SITE.phone)}</a>`],
    [t('Visit us'), esc(t(SITE.address))]
  ].map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${value}</dd></div>`).join('');
})();
