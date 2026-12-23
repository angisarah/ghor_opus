// index.html — renders latest stories & programs from the data files,
// and wires the hero slideshow and the core-values rail.
(function () {
  'use strict';
  const { t, esc, safeUrl, storyUrl, stories, programs, storyCard, programCard, firstImage, reveal } = window.GHOR;

  // Hero rail: two latest stories (featured first)
  const latest = [...stories()].sort((a, b) => (b.featured === true) - (a.featured === true));
  document.getElementById('heroStories').innerHTML = latest.slice(0, 2).map(s => `
    <a class="rail-story" href="${esc(storyUrl(s.id))}">
      <img src="${esc(safeUrl(firstImage(s), ''))}" alt="" width="52" height="52">
      <span><small>${esc(t(s.label || 'Story'))}</small><strong>${esc(s.title)}</strong></span>
      <span class="arrow" aria-hidden="true">→</span>
    </a>`).join('');

  // Programs + stories sections
  const progEl = document.getElementById('homePrograms');
  progEl.innerHTML = programs().slice(0, 4).map(programCard).join('');
  const storyEl = document.getElementById('homeStories');
  storyEl.innerHTML = stories().slice(0, 3).map(storyCard).join('');
  reveal(progEl);
  reveal(storyEl);

  // Hero slideshow: slowly cross-fade between the two photos. The second one is only
  // loaded without Data Saver, a slow connection or reduced motion.
  const SLIDE_MS = 8000; // time between fades (the fade itself is 2.5s, in index.html)
  const slide = document.getElementById('heroSlide');
  const toggle = document.getElementById('heroToggle');
  const conn = navigator.connection || {};
  const reducedMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = null;
  const setPlaying = playing => {
    clearInterval(timer);
    timer = playing ? setInterval(() => slide.classList.toggle('is-visible'), SLIDE_MS) : null;
    toggle.toggleAttribute('data-playing', playing);
    toggle.setAttribute('aria-label', t(playing ? 'Pause background slideshow' : 'Play background slideshow'));
  };
  if (!reducedMotion && !conn.saveData && !/(^|-)2g$/.test(conn.effectiveType || '')) {
    slide.addEventListener('load', () => {
      setPlaying(true);
      toggle.hidden = false;
      toggle.addEventListener('click', () => setPlaying(!timer));
    }, { once: true });
    const load = () => { slide.src = slide.dataset.src; };
    if (document.readyState === 'complete') load();
    else window.addEventListener('load', load, { once: true });
  }

  // Core-values rail buttons
  const rail = document.getElementById('valuesRail');
  document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
    rail.scrollBy({ left: Number(btn.dataset.scroll) * 360, behavior: 'smooth' });
  }));
})();
