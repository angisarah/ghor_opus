// Detail page for a story (emergency-detail.html) or a program (emergency-detail2.html).
// <body data-source="stories|programs"> picks the data set; ?id=<id> picks the item.
(function () {
  'use strict';
  const G = window.GHOR;
  const { t, esc, safeUrl, safeColor, sanitizeHtml } = G;

  const isPrograms = document.body.dataset.source === 'programs';
  const list = isPrograms ? G.programs() : G.stories();
  const $ = id => document.getElementById(id);

  // ── Gallery ──────────────────────────────────────────────
  let images = [];
  let index = 0;

  function galleryHtml() {
    if (!images.length) return '';
    const many = images.length > 1;
    return `
      <figure class="gallery" aria-roledescription="carousel" aria-label="${esc(t('Photo gallery'))}">
        <div class="gallery-main">
          <img id="galleryImg" src="${esc(images[0].src)}" alt="${esc(images[0].caption || '')}">
          ${many ? `<span class="gallery-count" id="galleryCount">1 / ${images.length}</span>
          <button type="button" class="gallery-btn prev" data-gallery="prev" aria-label="${esc(t('Previous photo'))}">←</button>
          <button type="button" class="gallery-btn next" data-gallery="next" aria-label="${esc(t('Next photo'))}">→</button>` : ''}
        </div>
        <figcaption class="gallery-caption" id="galleryCaption">${esc(images[0].caption || '')}</figcaption>
        ${many ? `<div class="gallery-thumbs">${images.map((img, i) => `
          <button type="button" class="gallery-thumb" data-gallery="${i}" aria-label="${esc(t('Show photo {n}', { n: i + 1 }))}"${i === 0 ? ' aria-current="true"' : ''}>
            <img src="${esc(img.src)}" alt="" loading="lazy">
          </button>`).join('')}</div>` : ''}
      </figure>`;
  }

  function goTo(i) {
    if (images.length < 2) return;
    index = (i + images.length) % images.length;
    const img = $('galleryImg');
    img.classList.add('fading');
    setTimeout(() => {
      img.src = images[index].src;
      img.alt = images[index].caption || '';
      img.classList.remove('fading');
    }, 180);
    $('galleryCaption').textContent = images[index].caption || '';
    $('galleryCount').textContent = `${index + 1} / ${images.length}`;
    document.querySelectorAll('.gallery-thumb').forEach((t, n) => {
      t.toggleAttribute('aria-current', n === index);
      if (n === index) t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-gallery]');
    if (!btn) return;
    const v = btn.dataset.gallery;
    goTo(v === 'next' ? index + 1 : v === 'prev' ? index - 1 : Number(v));
  });

  document.addEventListener('keydown', e => {
    if (!$('galleryImg') || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') goTo(index + 1);
    if (e.key === 'ArrowLeft') goTo(index - 1);
  });

  // ── Sections ─────────────────────────────────────────────
  function sectionHtml(sec, gallery) {
    if (sec.isTimeline) {
      return `<section class="article-section"><h2>${esc(sec.title)}</h2><div class="timeline">
        ${(sec.timeline || []).map(t => `<div class="tl-item"><div class="tl-date">${esc(t.date)}</div>
          <h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join('')}</div></section>`;
    }
    // Only consume the gallery when this section actually contains the marker.
    const body = sanitizeHtml(sec.body || '').replace('IMAGE_GALLERY', () => gallery.take());
    return `<section class="article-section">${sec.title ? `<h2>${esc(sec.title)}</h2>` : ''}${body}</section>`;
  }

  // ── Render ───────────────────────────────────────────────
  function render(item) {
    if (!item) {
      document.title = t('Page not found') + ' · Generous Hands of Relief';
      $('detailTitle').textContent = t('Page not found');
      $('detailSub').textContent = '';
      $('articleMain').innerHTML = `<div class="not-found"><h2>${esc(t('We couldn’t find that page'))}</h2>
        <p>${esc(t('It may have been moved or removed.'))}</p>
        <a class="btn btn--primary" href="${isPrograms ? 'what-we-do.html' : 'stories.html'}">← ${esc(t(isPrograms ? 'Back to programs' : 'Back to stories'))}</a></div>`;
      ['stats', 'sidebarFacts', 'sidebarProgress', 'relatedGrid'].forEach(id => { $(id).innerHTML = ''; });
      return;
    }

    document.title = item.title + ' · Generous Hands of Relief';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', item.excerpt || item.summary || item.intro || '');

    // Hero
    const heroImg = safeUrl(G.firstImage(item), '');
    $('heroBg').style.background = heroImg
      ? `url("${heroImg.replace(/["\\]/g, '')}") center/cover`
      : safeColor(item.color);
    $('breadcrumbSection').textContent = t(isPrograms ? 'Programs' : 'Stories & News');
    $('breadcrumbTitle').textContent = item.title;
    $('detailTag').textContent = t(item.tag || item.label || (isPrograms ? 'Program' : 'Story'));
    $('detailTitle').textContent = item.title;
    $('detailSub').textContent = item.subtitle || item.excerpt || '';
    $('detailMeta').innerHTML = [item.date && `📅 ${esc(item.date)}`, item.location && `📍 ${esc(item.location)}`]
      .filter(Boolean).map(t => `<span>${t}</span>`).join('');

    // Stats
    $('stats').innerHTML = (item.stats || []).map(s => `
      <div class="stat reveal"><span class="stat-num">${esc(s.num)}</span><span class="stat-lbl">${esc(s.lbl)}</span></div>`).join('');

    // Article (gallery goes where IMAGE_GALLERY appears, else after the intro)
    images = (item.images || []).map(i => ({ src: safeUrl(i.src, ''), caption: i.caption || '' })).filter(i => i.src);
    index = 0;
    const html = galleryHtml();
    let used = false;
    const gallery = { take: () => (used ? '' : ((used = true), html)) };
    const sections = (item.sections || []).map(s => sectionHtml(s, gallery)).join('');
    $('articleMain').innerHTML =
      (item.intro ? `<p class="article-intro">${esc(item.intro)}</p>` : '') +
      (used || !html ? '' : html) + sections;
    // If no section used the marker, the gallery was placed after the intro above.

    // Sidebar
    $('sidebarFacts').innerHTML = (item.facts || []).length
      ? `<h3>${esc(t('Key facts'))}</h3>` + item.facts.map(f => `<div class="fact"><span>${esc(f.label)}</span><strong>${esc(f.value)}</strong></div>`).join('')
      : '';
    $('sidebarFacts').hidden = !(item.facts || []).length;
    $('sidebarProgress').innerHTML = (item.progress || []).length
      ? `<h3>${esc(t('Progress'))}</h3>` + item.progress.map(p => {
        const pct = Math.max(0, Math.min(100, Number(p.pct) || 0));
        return `<div class="prog"><div class="prog-head"><span>${esc(p.label)}</span><strong>${pct}%</strong></div>
          <div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div></div>`;
      }).join('')
      : '';
    $('sidebarProgress').hidden = !(item.progress || []).length;

    // Share links
    const here = encodeURIComponent(location.href);
    const title = encodeURIComponent(item.title);
    $('shareFb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + here;
    $('shareX').href = 'https://x.com/intent/post?url=' + here + '&text=' + title;
    $('shareIn').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + here;

    // Related: listed relatedIds, topped up with other items
    const byId = id => list.find(x => x.id === id);
    const related = (item.relatedIds || []).map(byId).filter(x => x && x !== item);
    list.forEach(x => { if (related.length < 3 && x !== item && !related.includes(x)) related.push(x); });
    $('relatedTitle').textContent = t(isPrograms ? 'Other programs' : 'More stories');
    $('relatedGrid').innerHTML = related.slice(0, 3).map(isPrograms ? G.programCard : G.storyCard).join('');
    G.reveal(document);
  }

  $('copyLink').addEventListener('click', async e => {
    const btn = e.currentTarget; // currentTarget is null once the handler awaits
    try {
      await navigator.clipboard.writeText(location.href);
      btn.textContent = t('Copied ✓');
    } catch (err) {
      btn.textContent = t('Copy failed');
    }
  });

  // Admin "Preview full page": shows an unpublished item stored in this browser only.
  function previewItem() {
    if (new URLSearchParams(location.search).get('preview') !== '1') return null;
    try {
      const p = JSON.parse(localStorage.getItem('ghor-preview'));
      if (!p || p.source !== document.body.dataset.source || !p.item || typeof p.item !== 'object') return null;
      const bar = document.createElement('div');
      bar.className = 'preview-bar';
      bar.textContent = t('Preview — this version is not published yet.');
      document.body.prepend(bar);
      return p.item;
    } catch (e) { return null; }
  }

  const current = () => {
    const preview = previewItem();
    if (preview) return preview;
    const id = new URLSearchParams(location.search).get('id');
    return id ? list.find(x => x.id === id) : list[0];
  };
  render(current());
  window.addEventListener('popstate', () => render(current()));
})();
