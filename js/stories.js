// stories.html — featured story + filterable grid (filter kept in ?type=).
(function () {
  'use strict';
  const { t, esc, safeUrl, storyUrl, stories, storyCard, firstImage, reveal } = window.GHOR;
  const chips = document.querySelectorAll('.chip[data-type]');
  const types = [...chips].map(c => c.dataset.type);
  let active = new URLSearchParams(location.search).get('type');
  if (!types.includes(active)) active = 'all';

  function featuredHtml(s) {
    const img = safeUrl(firstImage(s), '');
    return `
      <article class="card feature reveal">
        <div class="card-media">${img ? `<img src="${esc(img)}" alt="">` : ''}<span class="card-badge">${esc(t('Featured'))} · ${esc(t(s.label || 'Story'))}</span></div>
        <div class="card-body">
          <div class="card-meta">${s.date ? `<span>${esc(s.date)}</span>` : ''}${s.location ? `<span>${esc(s.location)}</span>` : ''}</div>
          <h2 class="card-title"><a class="card-stretch" href="${esc(storyUrl(s.id))}">${esc(s.title)}</a></h2>
          <p class="card-text">${esc(s.excerpt || s.subtitle || '')}</p>
          <span class="card-cta">${esc(t('Read the full story'))} <span class="arrow" aria-hidden="true">→</span></span>
        </div>
      </article>`;
  }

  function render() {
    const list = active === 'all' ? stories() : stories().filter(s => s.type === active);
    const feat = list.find(s => s.featured) || list[0];
    const rest = list.filter(s => s !== feat);
    document.getElementById('featuredStory').innerHTML = feat ? featuredHtml(feat) : '';
    const grid = document.getElementById('storiesGrid');
    grid.innerHTML = rest.length ? rest.map(storyCard).join('')
      : (feat ? '' : '<p class="empty">' + esc(t('No stories in this category yet.')) + '</p>');
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.type === active)));
    reveal(document.getElementById('featuredStory'));
    reveal(grid);
  }

  chips.forEach(chip => chip.addEventListener('click', () => {
    active = chip.dataset.type;
    const url = new URL(location.href);
    active === 'all' ? url.searchParams.delete('type') : url.searchParams.set('type', active);
    history.replaceState(null, '', url);
    render();
  }));

  render();
})();
