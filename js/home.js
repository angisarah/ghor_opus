// index.html — renders latest stories & programs from the data files,
// and wires the hero video control and the core-values rail.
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

  // Background video (~5 MB): only load it on larger screens, without Data Saver or a
  // slow connection, and never with reduced motion. Everyone else keeps the poster photo.
  const video = document.getElementById('heroVideo');
  const toggle = document.getElementById('videoToggle');
  const conn = navigator.connection || {};
  const mq = q => window.matchMedia && matchMedia(q).matches;
  const wantVideo = video.dataset.src && mq('(min-width: 768px)') && !mq('(prefers-reduced-motion: reduce)') &&
    !conn.saveData && !/(^|-)2g$/.test(conn.effectiveType || '');
  const setState = playing => {
    toggle.toggleAttribute('data-playing', playing);
    toggle.setAttribute('aria-label', t(playing ? 'Pause background video' : 'Play background video'));
  };
  if (wantVideo) {
    video.src = video.dataset.src;
    video.play().then(() => setState(true), () => setState(false));
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      if (video.paused) video.play().then(() => setState(true), () => {});
      else { video.pause(); setState(false); }
    });
  }

  // Core-values rail buttons
  const rail = document.getElementById('valuesRail');
  document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
    rail.scrollBy({ left: Number(btn.dataset.scroll) * 360, behavior: 'smooth' });
  }));
})();
