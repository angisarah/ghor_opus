// index.html — renders latest stories & programs from the data files,
// and wires the hero video control and the core-values rail.
(function () {
  'use strict';
  const { esc, safeUrl, storyUrl, stories, programs, storyCard, programCard, firstImage, reveal } = window.GHOR;

  // Hero rail: two latest stories (featured first)
  const latest = [...stories()].sort((a, b) => (b.featured === true) - (a.featured === true));
  document.getElementById('heroStories').innerHTML = latest.slice(0, 2).map(s => `
    <a class="rail-story" href="${esc(storyUrl(s.id))}">
      <img src="${esc(safeUrl(firstImage(s), ''))}" alt="" loading="lazy">
      <span><small>${esc(s.label || 'Story')}</small><strong>${esc(s.title)}</strong></span>
    </a>`).join('');

  // Programs + stories sections
  const progEl = document.getElementById('homePrograms');
  progEl.innerHTML = programs().slice(0, 4).map(programCard).join('');
  const storyEl = document.getElementById('homeStories');
  storyEl.innerHTML = stories().slice(0, 3).map(storyCard).join('');
  reveal(progEl);
  reveal(storyEl);

  // Background video: respect reduced-motion and give users a pause control
  const video = document.getElementById('heroVideo');
  const toggle = document.getElementById('videoToggle');
  const setState = playing => {
    toggle.textContent = playing ? '❚❚' : '▶';
    toggle.setAttribute('aria-label', playing ? 'Pause background video' : 'Play background video');
  };
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
    setState(false);
  }
  toggle.addEventListener('click', () => {
    if (video.paused) { video.play(); setState(true); } else { video.pause(); setState(false); }
  });

  // Core-values rail buttons
  const rail = document.getElementById('valuesRail');
  document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
    rail.scrollBy({ left: Number(btn.dataset.scroll) * 360, behavior: 'smooth' });
  }));
})();
