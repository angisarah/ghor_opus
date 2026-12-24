// index.html + where-we-work.html — interactive outline map: Ethiopia lightly tinted, Tigray
// highlighted. Optional extras: buttons with data-map-focus="hq|program|region" anywhere on the
// page highlight that item, and <svg data-locator> gets a small map of Africa.
// Views ("Ethiopia" / "Tigray"), zoom buttons, drag, pinch and Ctrl + wheel all move the
// SVG viewBox. Outlines come from js/map-data.js.
(function () {
  'use strict';
  const { t } = window.GHOR;
  const M = window.GHOR_MAP;
  const card = document.getElementById('map');
  if (!card || !M) return;

  const svg = card.querySelector('svg:not([data-locator])');
  const caption = document.getElementById('mapCaption');
  const zoomIn = card.querySelector('[data-zoom="in"]');
  const zoomOut = card.querySelector('[data-zoom="out"]');
  const viewBtns = [...card.querySelectorAll('[data-view]')];
  const HQ_TEXT = t('Headquarters · Mekelle, Tigray');

  // ── Draw ─────────────────────────────────────────────────
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    return (parent || svg).appendChild(n);
  };
  const text = (cls, p, parent) => {
    el('text', { class: cls, x: p.x, y: p.y }, parent).textContent = t(p.name);
  };

  // Hover, focus or tap shows a name in the caption; leaving restores the headquarters
  const describe = (node, label, onSelect) => {
    const show = () => { caption.textContent = label; };
    const reset = () => { caption.textContent = HQ_TEXT; };
    const on = active => { node.classList.toggle('is-active', active); (active ? show : reset)(); };
    node.addEventListener('pointerenter', show);
    node.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') reset(); });
    node.addEventListener('click', () => { if (!moved) { show(); if (onSelect) onSelect(); } });
    if (!onSelect) return on;
    node.setAttribute('tabindex', '0');
    node.setAttribute('role', 'button');
    node.setAttribute('aria-label', label);
    node.addEventListener('focus', show);
    node.addEventListener('blur', reset);
    node.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      show();
      onSelect();
    });
    return on;
  };
  const highlight = {}; // hq / program / region → function (active)

  let moved = false; // true while a drag is in progress, so it doesn't count as a click
  el('path', { class: 'map-neighbours', d: M.neighbours });
  M.regions.forEach(r => {
    const home = r.id === 'ET-TI';
    const path = el('path', { class: 'map-region' + (home ? ' is-home' : ''), d: r.d });
    const on = describe(path, t(home ? 'Tigray region' : r.name), home ? () => setView('tigray') : null);
    if (home) highlight.region = on;
  });
  M.countries.forEach(c => text('map-country is-' + c.name.toLowerCase().replace(/ /g, '-'), c));
  text('map-home-label', { name: 'Tigray', ...M.tigrayLabel });
  M.places.forEach(p => {
    const g = el('g', { class: 'map-place' + (p.kind ? ' is-' + p.kind : '') });
    if (p.kind === 'hq') el('circle', { class: 'map-halo', cx: p.x, cy: p.y }, g);
    el('circle', { class: 'map-dot', cx: p.x, cy: p.y }, g);
    text('map-place-label', p, g);
    if (p.kind) {
      highlight[p.kind] = describe(g, p.kind === 'hq' ? HQ_TEXT : t('Community programs · Adigrat, Tigray'), () => setView('tigray'));
    }
  });

  // ── Camera: x, y = centre, w = width, in map units ───────
  let cam = null;
  let view = 'ethiopia';
  let frame = 0;
  const MIN_W = 320;
  const ratio = () => (svg.clientHeight / svg.clientWidth) || 1;
  const fit = (box, pad) => ({
    x: (box[0] + box[2]) / 2,
    y: (box[1] + box[3]) / 2,
    w: Math.max(box[2] - box[0], (box[3] - box[1]) / ratio()) * pad
  });
  const home = () => fit(M.ethiopia, 1.1);
  const target = (v = view) => (v === 'tigray' ? fit(M.tigray, 1.35) : home());
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  function draw(next) {
    // never zoom out or drag past the whole-country view
    const max = home();
    const w = clamp(next.w, MIN_W, max.w);
    const dx = (max.w - w) / 2;
    cam = { w, x: clamp(next.x, max.x - dx, max.x + dx), y: clamp(next.y, max.y - dx * ratio(), max.y + dx * ratio()) };
    const h = w * ratio();
    svg.setAttribute('viewBox', [cam.x - w / 2, cam.y - h / 2, w, h].map(n => n.toFixed(1)).join(' '));
    svg.style.setProperty('--u', w / svg.clientWidth); // map units per pixel: keeps text and pins one size
    card.classList.toggle('is-zoomed', w < max.w * 0.6);
    // aria-disabled, not disabled: a disabled button would drop the keyboard focus
    zoomIn.setAttribute('aria-disabled', w <= MIN_W * 1.001);
    zoomOut.setAttribute('aria-disabled', w >= max.w * 0.999);
  }

  function setActive(name) {
    view = name;
    viewBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === name)));
  }

  function moveTo(to) {
    cancelAnimationFrame(frame);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return draw(to);
    const from = cam;
    const start = performance.now();
    const step = now => {
      const p = clamp((now - start) / 700, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      draw({ x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w: from.w * Math.pow(to.w / from.w, e) });
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }

  function setView(name) {
    setActive(name);
    moveTo(target());
  }

  viewBtns.forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
  const zoomBy = f => {
    setActive('');
    moveTo({ ...cam, w: clamp(cam.w * f, MIN_W, home().w) });
  };
  const zoomBtn = (btn, f) => btn.addEventListener('click', () => { if (btn.getAttribute('aria-disabled') !== 'true') zoomBy(f); });
  zoomBtn(zoomIn, 1 / 1.6);
  zoomBtn(zoomOut, 1.6);

  // Page buttons that point at something on the map
  document.querySelectorAll('[data-map-focus]').forEach(b => {
    const on = highlight[b.dataset.mapFocus];
    ['pointerenter', 'focus'].forEach(e => b.addEventListener(e, () => on(true)));
    ['pointerleave', 'blur'].forEach(e => b.addEventListener(e, () => on(false)));
    b.addEventListener('click', () => {
      on(true);
      setView('tigray');
      // A town gets a closer view, centred on it; the region keeps the Tigray view
      const town = M.places.find(p => p.kind === b.dataset.mapFocus);
      if (town) {
        setActive('');
        moveTo({ x: town.x, y: town.y, w: Math.max(MIN_W, target('tigray').w * 0.55) });
      }
      // On phones the buttons sit below the map: bring it back into view
      const r = card.getBoundingClientRect();
      if (r.top < 0 || r.bottom > innerHeight) card.scrollIntoView({ block: 'center' });
    });
  });

  const locator = card.querySelector('[data-locator]');
  if (locator) {
    el('path', { class: 'locator-africa', d: M.locator.africa }, locator);
    el('path', { class: 'locator-ethiopia', d: M.locator.ethiopia }, locator);
  }

  // Zoom keeping the map point under (px, py) in place
  function zoomAt(px, py, f) {
    const r = svg.getBoundingClientRect();
    const w = clamp(cam.w * f, MIN_W, home().w);
    const ox = (px - r.left) / r.width - 0.5;
    const oy = ((py - r.top) / r.height - 0.5) * ratio();
    draw({ w, x: cam.x + ox * (cam.w - w), y: cam.y + oy * (cam.w - w) });
  }

  // Plain wheel keeps scrolling the page; Ctrl + wheel (or trackpad pinch) zooms the map
  svg.addEventListener('wheel', e => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    cancelAnimationFrame(frame);
    setActive('');
    zoomAt(e.clientX, e.clientY, Math.exp(clamp(e.deltaY, -60, 60) / 150));
  }, { passive: false });

  // Drag with one pointer, pinch with two
  const pts = new Map();
  let travel = 0;
  const middle = () => {
    const p = [...pts.values()];
    const q = p[1] || p[0];
    return { x: (p[0].x + q.x) / 2, y: (p[0].y + q.y) / 2, d: Math.hypot(p[0].x - q.x, p[0].y - q.y) };
  };
  svg.addEventListener('pointerdown', e => {
    if (e.button || pts.size > 1) return;
    if (!pts.size) { travel = 0; moved = false; }
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });
  window.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    const a = middle();
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const b = middle();
    travel += Math.hypot(b.x - a.x, b.y - a.y) + Math.abs(b.d - a.d);
    if (travel < 5) return;
    if (!moved) { moved = true; cancelAnimationFrame(frame); setActive(''); card.classList.add('is-dragging'); }
    const u = cam.w / svg.clientWidth;
    draw({ w: cam.w, x: cam.x - (b.x - a.x) * u, y: cam.y - (b.y - a.y) * u });
    if (a.d && b.d) zoomAt(b.x, b.y, a.d / b.d);
  });
  const release = e => {
    pts.delete(e.pointerId);
    if (!pts.size) card.classList.remove('is-dragging');
  };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  draw(home());
  new ResizeObserver(() => {
    if (!svg.clientWidth) return;
    cancelAnimationFrame(frame);
    draw(view ? target() : cam);
  }).observe(svg);
})();
