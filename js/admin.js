/* ═══════════════════════════════════════════════════════════
   admin.js — GHOR content editor for stories-data.js and
   program-data.js on a static site.

   Publishing = committing the regenerated data file to the
   site's GitHub repository with the editor's own access token
   (GitHub Pages / Netlify / Cloudflare Pages then redeploy).
   Offline mode = download the file and upload it yourself.

   Security notes:
   • The token is kept in sessionStorage (or localStorage when
     "Remember" is ticked) and is only ever sent to api.github.com.
   • Content from the data files is never inserted as HTML here:
     the UI is built with DOM APIs and textContent only.
   • Data files are read with a parser, never eval'd.
═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  if (window.top !== window.self) { // refuse to run inside a frame (clickjacking)
    document.body.textContent = 'This page cannot be displayed in a frame.';
    return;
  }

  const { serializeDataFile, parseDataFile } = window.GHORSerialize;

  // ── Config ───────────────────────────────────────────────
  const DEFAULT_REPO = { owner: 'angisarah', repo: 'ghor_opus', branch: 'master', dir: '' };
  const TYPES = ['story', 'event', 'report', 'emergency', 'program'];
  const COLLECTIONS = {
    stories: {
      label: 'Stories', single: 'story', file: 'stories-data.js', varName: 'STORIES_DATA',
      page: 'emergency-detail.html', source: 'stories'
    },
    programs: {
      label: 'Programs', single: 'program', file: 'program-data.js', varName: 'PROGRAMS_DATA',
      page: 'emergency-detail2.html', source: 'programs'
    }
  };
  const MAX_UPLOAD = 8 * 1024 * 1024;
  const MAX_DIM = 1800;

  // ── State ────────────────────────────────────────────────
  const state = {
    col: 'stories',
    data: { stories: [], programs: [] },
    original: { stories: '[]', programs: '[]' }, // JSON of last loaded/published version
    sha: { stories: null, programs: null },
    selected: { stories: 0, programs: 0 },
    gh: null, // { owner, repo, branch, dir, token }
    blobs: {}, // freshly uploaded image path → blob URL (until the site redeploys)
    idTouched: false
  };

  // ── Small helpers ────────────────────────────────────────
  const $ = id => document.getElementById(id);
  const clone = v => JSON.parse(JSON.stringify(v));
  const items = () => state.data[state.col];
  const current = () => items()[state.selected[state.col]];
  const isDirty = col => JSON.stringify(state.data[col]) !== state.original[col];
  const slugify = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'item';
  const safeUrl = (v, fb = '') => {
    const u = String(v || '').trim();
    if (!u) return fb;
    if (/^https?:/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u) || u.startsWith('//')) return fb;
    return u;
  };
  const imgSrc = path => state.blobs[path] || safeUrl(path);

  /** Tiny DOM builder: h('div', {class:'x', onclick: fn}, 'text', child) — text is never parsed as HTML. */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v == null || v === false) return;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'value') el.value = v;
      else if (k === 'checked') el.checked = !!v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    kids.flat().forEach(k => k != null && k !== false && el.append(k.nodeType ? k : String(k)));
    return el;
  }

  function toast(msg, kind) {
    const t = h('div', { class: 'toast ' + (kind || ''), role: 'status' }, msg);
    $('toasts').append(t);
    setTimeout(() => t.remove(), kind === 'error' ? 9000 : 4500);
  }

  const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  // ── Storage (token + drafts) ─────────────────────────────
  const AUTH_KEY = 'ghor-admin:auth';
  const draftKey = col => 'ghor-admin:draft:' + col;
  const lsGet = (store, k) => { try { return JSON.parse(store.getItem(k)); } catch (e) { return null; } };
  const lsSet = (store, k, v) => { try { v == null ? store.removeItem(k) : store.setItem(k, JSON.stringify(v)); } catch (e) { /* full/blocked */ } };

  const saveDraft = debounce(col => {
    if (isDirty(col)) lsSet(localStorage, draftKey(col), { json: JSON.stringify(state.data[col]), base: state.original[col], at: Date.now() });
    else lsSet(localStorage, draftKey(col), null);
  }, 600);

  // ── GitHub API ───────────────────────────────────────────
  const repoPath = file => (state.gh.dir ? state.gh.dir.replace(/^\/+|\/+$/g, '') + '/' : '') + file;
  const encPath = p => p.split('/').map(encodeURIComponent).join('/');

  async function gh(path, opts = {}) {
    const g = state.gh;
    const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(g.owner)}/${encodeURIComponent(g.repo)}${path}`, {
      ...opts,
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: 'Bearer ' + g.token,
        'X-GitHub-Api-Version': '2022-11-28',
        ...(opts.body ? { 'Content-Type': 'application/json' } : {})
      },
      cache: 'no-store',
      referrerPolicy: 'no-referrer'
    });
    if (!res.ok) {
      let msg = res.status + ' ' + res.statusText;
      try { msg = (await res.json()).message || msg; } catch (e) { /* not json */ }
      const err = new Error(res.status === 401 ? 'The token is invalid or has expired.' :
        res.status === 404 ? 'Not found — check owner, repository, branch, folder and token access.' :
          res.status === 403 ? 'Permission denied — the token needs “Contents: Read and write”. (' + msg + ')' : msg);
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  const toB64 = bytes => {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  };
  const fromB64 = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), c => c.charCodeAt(0)));

  async function ghGetFile(file) {
    const r = await gh('/contents/' + encPath(repoPath(file)) + '?ref=' + encodeURIComponent(state.gh.branch));
    return { sha: r.sha, text: fromB64(r.content) };
  }

  async function ghPutFile(file, bytes, message, sha) {
    const body = { message, content: toB64(bytes), branch: state.gh.branch };
    if (sha) body.sha = sha;
    const r = await gh('/contents/' + encPath(repoPath(file)), { method: 'PUT', body: JSON.stringify(body) });
    return r.content.sha;
  }

  // ── Sign-in ──────────────────────────────────────────────
  function guessRepo() {
    // On GitHub Pages: https://<owner>.github.io/<repo>/admin.html
    const m = /^([a-z0-9-]+)\.github\.io$/i.exec(location.hostname);
    if (!m) return DEFAULT_REPO;
    const first = location.pathname.split('/').filter(Boolean)[0];
    return { ...DEFAULT_REPO, owner: m[1], repo: first && !first.endsWith('.html') ? first : m[1] + '.github.io' };
  }

  function initGate() {
    const saved = lsGet(sessionStorage, AUTH_KEY) || lsGet(localStorage, AUTH_KEY);
    const form = $('ghForm');
    const defaults = saved || guessRepo();
    ['owner', 'repo', 'branch', 'dir'].forEach(k => { form.elements[k].value = defaults[k] || ''; });
    if (saved && saved.token) connect(saved, !!lsGet(localStorage, AUTH_KEY));

    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = form.elements;
      const cfg = {
        owner: f.owner.value.trim(), repo: f.repo.value.trim(), branch: f.branch.value.trim() || 'master',
        dir: f.dir.value.trim(), token: f.token.value.trim()
      };
      if (!/^[\w.-]+$/.test(cfg.owner) || !/^[\w.-]+$/.test(cfg.repo)) {
        $('ghError').textContent = 'Owner and repository may only contain letters, numbers, “-”, “_” and “.”.';
        return;
      }
      connect(cfg, f.remember.checked);
    });

    $('offlineBtn').addEventListener('click', () => {
      state.gh = null;
      loadFromPage();
      showApp();
    });
  }

  async function connect(cfg, remember) {
    $('ghError').textContent = '';
    const btn = $('ghForm').querySelector('button[type=submit]');
    btn.disabled = true;
    btn.textContent = 'Connecting…';
    state.gh = cfg;
    try {
      const repo = await gh('');
      if (!repo.permissions || !repo.permissions.push) throw new Error('This token can read but not write to the repository.');
      for (const col of Object.keys(COLLECTIONS)) {
        const f = await ghGetFile(COLLECTIONS[col].file);
        state.data[col] = parseDataFile(f.text);
        state.original[col] = JSON.stringify(state.data[col]);
        state.sha[col] = f.sha;
      }
      lsSet(sessionStorage, AUTH_KEY, cfg);
      lsSet(localStorage, AUTH_KEY, remember ? cfg : null);
      $('ghForm').elements.token.value = '';
      showApp();
    } catch (err) {
      state.gh = null;
      lsSet(sessionStorage, AUTH_KEY, null);
      $('ghError').textContent = err.message;
    } finally {
      btn.disabled = false;
      btn.textContent = 'Connect & edit';
    }
  }

  function loadFromPage() {
    Object.entries(COLLECTIONS).forEach(([col, c]) => {
      state.data[col] = clone(Array.isArray(window[c.varName]) ? window[c.varName] : []);
      state.original[col] = JSON.stringify(state.data[col]);
    });
  }

  function showApp() {
    $('gate').hidden = true;
    $('app').hidden = false;
    $('connInfo').textContent = state.gh
      ? `GitHub · ${state.gh.owner}/${state.gh.repo} @ ${state.gh.branch}`
      : 'Offline · changes are downloaded as files';
    $('publishBtn').hidden = !state.gh;
    checkDrafts();
    renderAll();
  }

  // ── Drafts ───────────────────────────────────────────────
  function checkDrafts() {
    const found = Object.keys(COLLECTIONS).map(col => [col, lsGet(localStorage, draftKey(col))])
      .filter(([col, d]) => d && d.json && d.json !== state.original[col]);
    if (!found.length) return;
    const when = new Date(Math.max(...found.map(([, d]) => d.at))).toLocaleString();
    const stale = found.some(([col, d]) => d.base !== state.original[col]);
    $('draftText').textContent = `You have unpublished edits to ${found.map(([c]) => COLLECTIONS[c].label.toLowerCase()).join(' and ')} from ${when}.` +
      (stale ? ' Note: the published file has changed since then — restoring will replace those newer changes.' : '');
    $('draftBanner').hidden = false;
    $('draftRestore').onclick = () => {
      found.forEach(([col, d]) => { try { state.data[col] = JSON.parse(d.json); } catch (e) { /* corrupt draft */ } });
      $('draftBanner').hidden = true;
      renderAll();
      toast('Draft restored.', 'ok');
    };
    $('draftDiscard').onclick = () => {
      found.forEach(([col]) => lsSet(localStorage, draftKey(col), null));
      $('draftBanner').hidden = true;
    };
  }

  // ── Rendering: list ──────────────────────────────────────
  function renderAll() {
    document.querySelectorAll('.tabs [data-col]').forEach(t => t.setAttribute('aria-selected', String(t.dataset.col === state.col)));
    $('addBtn').textContent = '+ New ' + COLLECTIONS[state.col].single;
    renderList();
    renderEditor();
    renderPreview();
    updateDirty();
  }

  function renderList() {
    const q = $('search').value.trim().toLowerCase();
    const list = $('itemList');
    list.replaceChildren();
    items().forEach((it, i) => {
      if (q && !`${it.title} ${it.id} ${it.label}`.toLowerCase().includes(q)) return;
      const thumb = it.image || (it.images && it.images[0] && it.images[0].src);
      const li = h('li', {
        class: 'item', 'aria-current': String(i === state.selected[state.col]), tabindex: 0,
        onclick: () => select(i),
        onkeydown: e => { if (e.key === 'Enter') select(i); }
      },
        thumb ? h('img', { class: 'item-thumb', src: imgSrc(thumb), alt: '', loading: 'lazy' })
          : h('span', { class: 'item-thumb' }, it.icon || '📝'),
        h('span', {}, h('span', { class: 'item-title' }, (it.featured ? '★ ' : '') + (it.title || '(untitled)')),
          h('span', { class: 'item-sub' }, [it.type, it.date].filter(Boolean).join(' · '))),
        q ? null : h('span', { class: 'item-move' },
          h('button', { type: 'button', 'aria-label': 'Move up', title: 'Move up', onclick: e => { e.stopPropagation(); move(i, -1); } }, '▲'),
          h('button', { type: 'button', 'aria-label': 'Move down', title: 'Move down', onclick: e => { e.stopPropagation(); move(i, 1); } }, '▼'))
      );
      list.append(li);
    });
    if (!list.children.length) list.append(h('li', { class: 'item-sub', style: 'padding:12px' }, q ? 'No matches.' : 'Nothing here yet.'));
  }

  function select(i) {
    state.selected[state.col] = i;
    state.idTouched = true;
    renderList();
    renderEditor();
    renderPreview();
  }

  function move(i, d) {
    const arr = items();
    const j = i + d;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    if (state.selected[state.col] === i) state.selected[state.col] = j;
    else if (state.selected[state.col] === j) state.selected[state.col] = i;
    changed(true);
  }

  // ── Rendering: editor ────────────────────────────────────
  function changed(relist) {
    saveDraft(state.col);
    updateDirty();
    if (relist) { renderList(); renderEditor(); }
    else refreshLight();
    renderPreview();
  }
  const refreshLight = debounce(() => renderList(), 250);

  function updateDirty() {
    const dirty = Object.keys(COLLECTIONS).some(isDirty);
    $('dirtyInfo').hidden = !dirty;
    $('publishBtn').disabled = !dirty;
  }

  function field(label, obj, key, opts = {}) {
    const { type = 'text', hint, rows, options, placeholder, onChange, cls } = opts;
    let input;
    const onInput = () => {
      let v = type === 'checkbox' ? input.checked : input.value;
      if (type === 'number') v = input.value === '' ? 0 : Number(input.value);
      if (v === '' && opts.omitEmpty) delete obj[key]; else obj[key] = v;
      if (onChange) onChange(v);
      changed(false);
    };
    if (type === 'textarea') input = h('textarea', { class: 'input ' + (cls || ''), rows: rows || 4, placeholder, oninput: onInput, value: obj[key] || '' });
    else if (type === 'select') {
      input = h('select', { class: 'input', onchange: onInput },
        options.map(o => h('option', { value: o, selected: (obj[key] || '') === o ? true : null }, o || '—')));
      if (obj[key] && !options.includes(obj[key])) input.append(h('option', { value: obj[key], selected: true }, obj[key]));
    } else if (type === 'checkbox') {
      input = h('input', { type: 'checkbox', checked: !!obj[key], onchange: onInput });
      return h('label', { class: 'check' }, input, label);
    } else input = h('input', { class: 'input', type, placeholder, value: obj[key] == null ? '' : obj[key], oninput: onInput, min: opts.min, max: opts.max });
    return h('label', {}, label, input, hint ? h('span', { class: 'hint' }, hint) : null);
  }

  function imageField(label, obj, key) {
    const preview = h('img', { alt: '', src: imgSrc(obj[key]) || null });
    const text = h('input', {
      class: 'input', value: obj[key] || '', placeholder: 'images/photo.jpg or https://…',
      oninput: () => { obj[key] = text.value.trim(); preview.src = imgSrc(obj[key]); changed(false); }
    });
    const file = h('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', hidden: true });
    file.addEventListener('change', async () => {
      const f = file.files[0];
      file.value = '';
      if (!f) return;
      const path = await uploadImage(f);
      if (path) { obj[key] = path; text.value = path; preview.src = imgSrc(path); changed(false); }
    });
    return h('label', {}, label,
      h('div', { class: 'image-field' }, preview, text,
        h('button', { type: 'button', class: 'btn btn--outline btn--sm', onclick: () => file.click() }, 'Upload…'), file));
  }

  function repeater(title, obj, key, make, renderRow, opts = {}) {
    if (!Array.isArray(obj[key])) obj[key] = [];
    const arr = obj[key];
    const wrap = h('div', { class: 'repeater' });
    arr.forEach((row, i) => {
      const tools = h('div', { class: 'rep-tools' },
        h('button', { type: 'button', title: 'Move up', 'aria-label': 'Move up', disabled: i === 0 ? true : null, onclick: () => { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; changed(true); } }, '▲'),
        h('button', { type: 'button', title: 'Move down', 'aria-label': 'Move down', disabled: i === arr.length - 1 ? true : null, onclick: () => { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; changed(true); } }, '▼'),
        h('button', { type: 'button', class: 'danger', title: 'Remove', 'aria-label': 'Remove', onclick: () => { arr.splice(i, 1); changed(true); } }, '✕'));
      wrap.append(h('div', { class: 'rep-row' }, h('div', { class: 'rep-fields' + (opts.inline ? ' inline' : '') }, renderRow(row, i)), tools));
    });
    return h('section', { class: 'panel' }, h('h2', {}, title), opts.hint ? h('p', { class: 'hint' }, opts.hint) : null, wrap,
      h('button', { type: 'button', class: 'btn btn--outline btn--sm', style: 'justify-self:start', onclick: () => { arr.push(make()); changed(true); } }, '+ Add'));
  }

  function bodyEditor(sec) {
    const ta = h('textarea', {
      class: 'input code', rows: 9, value: sec.body || '',
      oninput: () => { sec.body = ta.value; changed(false); }
    });
    const wrapSel = (before, after, placeholder) => {
      const s = ta.selectionStart, e = ta.selectionEnd;
      const sel = ta.value.slice(s, e) || placeholder;
      ta.setRangeText(before + sel + after, s, e, 'end');
      ta.focus();
      sec.body = ta.value;
      changed(false);
    };
    const tb = h('div', { class: 'toolbar' },
      h('button', { type: 'button', onclick: () => wrapSel('<p>', '</p>\n', 'Paragraph text') }, '¶ Paragraph'),
      h('button', { type: 'button', onclick: () => wrapSel('<h3>', '</h3>\n', 'Sub-heading') }, 'H Heading'),
      h('button', { type: 'button', onclick: () => wrapSel('<strong>', '</strong>', 'bold text') }, 'B Bold'),
      h('button', { type: 'button', onclick: () => wrapSel('<ul>\n  <li>', '</li>\n</ul>\n', 'List item') }, '• List'),
      h('button', { type: 'button', onclick: () => wrapSel('<div class="pull-quote">\n  <p>“', '”</p>\n  <cite>— Name, place</cite>\n</div>\n', 'Quote') }, '❝ Quote'),
      h('button', { type: 'button', onclick: () => wrapSel('<a href="https://">', '</a>', 'link text') }, '🔗 Link'),
      h('button', { type: 'button', onclick: () => wrapSel('\nIMAGE_GALLERY\n', '', '') }, '🖼 Photo gallery here'));
    return h('label', {}, 'Body', tb, ta,
      h('span', { class: 'hint' }, 'Simple HTML: paragraphs, headings, bold, lists, quotes and links. Scripts and styles are removed automatically when the page shows.'));
  }

  function renderEditor() {
    const ed = $('editor');
    ed.replaceChildren();
    const it = current();
    const col = COLLECTIONS[state.col];
    if (!it) {
      ed.append(h('div', { class: 'empty-state' }, h('h2', {}, `No ${col.label.toLowerCase()} yet`),
        h('p', {}, `Click “+ New ${col.single}” to add one.`)));
      return;
    }
    const isProg = state.col === 'programs';
    const idInput = field('ID (used in the page link)', it, 'id', {
      hint: 'Changing the ID breaks existing links to this page.',
      onChange: () => { state.idTouched = true; }
    });

    ed.append(
      h('div', { class: 'editor-head' },
        h('h1', {}, it.title || '(untitled)'),
        h('button', { type: 'button', class: 'btn btn--outline btn--sm', onclick: duplicateItem }, 'Duplicate'),
        h('button', { type: 'button', class: 'btn btn--danger btn--sm', onclick: deleteItem }, 'Delete')),

      h('section', { class: 'panel' }, h('h2', {}, 'Basics'),
        field('Title *', it, 'title', {
          onChange: v => {
            if (!state.idTouched) {
              it.id = uniqueId(slugify(v), it);
              idInput.querySelector('input').value = it.id;
            }
            ed.querySelector('.editor-head h1').textContent = v || '(untitled)';
          }
        }),
        idInput,
        h('div', { class: 'grid-2' },
          field('Type', it, 'type', { type: 'select', options: TYPES }),
          field('Badge label', it, 'label', { hint: 'Shown on the card, e.g. “Story”.' }),
          field('Hero tag', it, 'tag', { hint: 'Shown above the page title.', omitEmpty: true }),
          field('Date', it, 'date', { placeholder: 'e.g. March 2026' }),
          field('Location', it, 'location', { placeholder: 'e.g. Mekelle, Tigray' }),
          field('Region', it, 'region', { omitEmpty: true })),
        isProg ? h('div', { class: 'grid-2' }, field('Icon (emoji)', it, 'icon', { placeholder: '🩺' })) : null,
        field('Subtitle', it, 'subtitle'),
        field('Show as featured', it, 'featured', { type: 'checkbox' })),

      h('section', { class: 'panel' }, h('h2', {}, 'Card'),
        isProg ? field('Summary (program card text)', it, 'summary', { type: 'textarea', rows: 3 }) : null,
        field('Excerpt (card text)', it, 'excerpt', { type: 'textarea', rows: 3 }),
        imageField('Cover image', it, 'image'),
        field('Hero colour (used when there is no photo)', it, 'color', { placeholder: 'linear-gradient(135deg,#0c4f63,#1E94B8)', omitEmpty: true })),

      h('section', { class: 'panel' }, h('h2', {}, 'Introduction'),
        field('Intro paragraph', it, 'intro', { type: 'textarea', rows: 5 })),

      repeater('Photo gallery', it, 'images', () => ({ src: '', caption: '' }), row => [
        imageField('Photo', row, 'src'),
        field('Caption', row, 'caption')
      ], { hint: 'Shown where a section contains IMAGE_GALLERY (or after the intro).' }),

      repeater('Sections', it, 'sections', () => ({ title: '', body: '<p></p>' }), sec => {
        const out = [field('Section title', sec, 'title'),
          field('Timeline section', sec, 'isTimeline', { type: 'checkbox', onChange: v => { if (v && !sec.timeline) sec.timeline = []; renderEditor(); } })];
        if (sec.isTimeline) {
          out.push(repeater('Timeline entries', sec, 'timeline', () => ({ date: '', title: '', text: '' }), t => [
            h('div', { class: 'grid-2' }, field('Date', t, 'date'), field('Title', t, 'title')),
            field('Text', t, 'text', { type: 'textarea', rows: 2 })]));
        } else out.push(bodyEditor(sec));
        return out;
      }),

      repeater('Key numbers', it, 'stats', () => ({ num: '', lbl: '' }), s => [
        field('Number', s, 'num', { placeholder: 'e.g. 1,200' }), field('Label', s, 'lbl', { placeholder: 'e.g. children reached' })
      ], { inline: true, hint: 'Shown in a strip under the page title. Use only real, verifiable figures.' }),

      repeater('Key facts (sidebar)', it, 'facts', () => ({ label: '', value: '' }), f => [
        field('Label', f, 'label'), field('Value', f, 'value')
      ], { inline: true }),

      repeater('Progress bars (sidebar)', it, 'progress', () => ({ label: '', pct: 0 }), p => [
        field('Label', p, 'label'), field('Percent', p, 'pct', { type: 'number', min: 0, max: 100 })
      ], { inline: true }),

      relatedPanel(it)
    );
  }

  function relatedPanel(it) {
    if (!Array.isArray(it.relatedIds)) it.relatedIds = [];
    const others = items().filter(x => x !== it);
    const missing = it.relatedIds.filter(id => !others.some(o => o.id === id));
    return h('section', { class: 'panel' }, h('h2', {}, 'Related ' + COLLECTIONS[state.col].label.toLowerCase()),
      h('p', { class: 'hint' }, 'Shown at the bottom of the page (topped up automatically if fewer than 3).'),
      h('div', { class: 'related-list' }, others.map(o => h('label', { class: 'check' },
        h('input', {
          type: 'checkbox', checked: it.relatedIds.includes(o.id), onchange: e => {
            it.relatedIds = e.target.checked ? [...it.relatedIds, o.id] : it.relatedIds.filter(x => x !== o.id);
            changed(false);
          }
        }), o.title || o.id))),
      missing.length ? h('button', {
        type: 'button', class: 'btn btn--outline btn--sm', style: 'justify-self:start',
        onclick: () => { it.relatedIds = it.relatedIds.filter(id => others.some(o => o.id === id)); changed(true); }
      }, `Remove ${missing.length} link(s) to items that no longer exist`) : null);
  }

  // ── Add / duplicate / delete ─────────────────────────────
  function uniqueId(base, self) {
    let id = base, n = 2;
    while (items().some(x => x !== self && x.id === id)) id = base + '-' + n++;
    return id;
  }

  function addItem() {
    const isProg = state.col === 'programs';
    const it = {
      id: uniqueId('new-' + COLLECTIONS[state.col].single),
      ...(isProg ? { icon: '✦', summary: '' } : {}),
      title: '', type: isProg ? 'program' : 'story', label: isProg ? 'Program' : 'Story',
      subtitle: '', date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      location: 'Tigray, Ethiopia', featured: false, excerpt: '', image: '', intro: '',
      images: [], stats: [], facts: [], progress: [],
      sections: [{ title: '', body: '<p></p>\nIMAGE_GALLERY' }], relatedIds: []
    };
    items().unshift(it);
    state.selected[state.col] = 0;
    state.idTouched = false;
    $('search').value = '';
    changed(true);
    renderPreview();
    const t = $('editor').querySelector('input.input');
    if (t) t.focus();
  }

  function duplicateItem() {
    const it = clone(current());
    it.title = (it.title || '') + ' (copy)';
    it.id = uniqueId(it.id + '-copy');
    items().splice(state.selected[state.col] + 1, 0, it);
    state.selected[state.col]++;
    state.idTouched = true;
    changed(true);
  }

  function deleteItem() {
    const it = current();
    if (!confirm(`Delete “${it.title || it.id}”? This is removed from the website when you publish.`)) return;
    items().splice(state.selected[state.col], 1);
    items().forEach(x => { if (Array.isArray(x.relatedIds)) x.relatedIds = x.relatedIds.filter(id => id !== it.id); });
    state.selected[state.col] = Math.max(0, state.selected[state.col] - 1);
    changed(true);
    toast('Deleted. Publish (or download) to apply it to the website.');
  }

  // ── Preview & validation ─────────────────────────────────
  function renderPreview() {
    const it = current();
    const box = $('previewCard');
    box.replaceChildren();
    if (it) {
      const img = imgSrc(it.image || (it.images && it.images[0] && it.images[0].src));
      const isProg = state.col === 'programs';
      const card = h('article', { class: 'card' },
        !isProg ? h('div', { class: 'card-media' }, img ? h('img', { src: img, alt: '' }) : null,
          it.label ? h('span', { class: 'card-badge' }, it.label) : null) : null,
        h('div', { class: 'card-body' },
          isProg ? h('span', { class: 'card-icon' }, it.icon || '✦') : h('div', { class: 'card-meta' }, h('span', {}, it.date || ''), h('span', {}, it.location || '')),
          h('h3', { class: 'card-title' }, it.title || '(untitled)'),
          h('p', { class: 'card-text' }, (isProg ? it.summary : it.excerpt) || it.subtitle || ''),
          h('span', { class: 'card-cta' }, isProg ? 'Learn more →' : 'Read story →')));
      box.append(card);
    }
    const issues = validate();
    $('issues').replaceChildren(...issues.map(([lvl, msg]) => h('div', { class: 'issue ' + lvl }, msg)));
  }

  /** Returns [level, message] pairs; 'error' blocks publishing. */
  function validate(col = state.col) {
    const out = [];
    const seen = new Set();
    state.data[col].forEach((it, i) => {
      const name = `“${it.title || '#' + (i + 1)}”`;
      if (!String(it.title || '').trim()) out.push(['error', `Item #${i + 1} has no title.`]);
      if (!String(it.id || '').trim()) out.push(['error', `${name} has no ID.`]);
      else if (/["<>`\\]/.test(it.id)) out.push(['error', `${name}: the ID cannot contain " < > \` or \\.`]);
      else if (seen.has(it.id)) out.push(['error', `${name}: the ID “${it.id}” is used twice.`]);
      seen.add(it.id);
      const urls = [it.image, ...(it.images || []).map(x => x.src)].filter(Boolean);
      urls.forEach(u => { if (!safeUrl(u)) out.push(['error', `${name}: image “${u}” is not an allowed address.`]); });
      if (it === current() && /<\s*(script|iframe|style)|on\w+\s*=|javascript:/i.test((it.sections || []).map(s => s.body || '').join(' ')))
        out.push(['warn', 'This text contains script-like code — it will be stripped out on the website.']);
    });
    return out;
  }

  function openPreview() {
    const it = current();
    if (!it) return;
    try {
      localStorage.setItem('ghor-preview', JSON.stringify({ source: COLLECTIONS[state.col].source, item: it, at: Date.now() }));
    } catch (e) { toast('Could not store the preview in this browser.', 'error'); return; }
    window.open(COLLECTIONS[state.col].page + '?preview=1', '_blank', 'noopener');
  }

  // ── Image upload (resize in the browser, then commit to images/uploads/) ──
  async function uploadImage(f) {
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { toast('Please choose a JPG, PNG or WebP image.', 'error'); return null; }
    if (f.size > MAX_UPLOAD) { toast('That image is larger than 8 MB.', 'error'); return null; }
    let blob = f;
    try { blob = await resize(f); } catch (e) { /* keep original */ }
    const ext = blob.type === 'image/png' ? 'png' : blob.type === 'image/webp' ? 'webp' : 'jpg';
    const name = slugify(f.name.replace(/\.[^.]+$/, '')) + '-' + Date.now().toString(36) + '.' + ext;
    const path = 'images/uploads/' + name;
    state.blobs[path] = URL.createObjectURL(blob);

    if (!state.gh) {
      const a = h('a', { href: state.blobs[path], download: name });
      a.click();
      toast(`Offline: “${name}” was downloaded. Copy it into the site's images/uploads/ folder when you upload the data file.`);
      return path;
    }
    try {
      toast('Uploading image…');
      await ghPutFile(path, new Uint8Array(await blob.arrayBuffer()), `Upload image ${name}`);
      toast('Image uploaded. It appears on the live site after the next deploy (usually about a minute).', 'ok');
      return path;
    } catch (err) {
      toast('Upload failed: ' + err.message, 'error');
      return null;
    }
  }

  async function resize(file) {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_DIM / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 900 * 1024) return file;
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const type = file.type === 'image/png' && file.size < 1.5e6 ? 'image/png' : 'image/jpeg';
    return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('encode'))), type, 0.84));
  }

  // ── Download & publish ───────────────────────────────────
  function fileText(col) {
    return serializeDataFile(COLLECTIONS[col].varName, state.data[col]);
  }

  function blockingIssues(col) {
    const errs = validate(col).filter(([l]) => l === 'error');
    if (errs.length) toast(`${COLLECTIONS[col].label}: fix ${errs.length} problem(s) first — ${errs[0][1]}`, 'error');
    return errs.length > 0;
  }

  function download() {
    const col = state.col;
    if (blockingIssues(col)) return;
    const url = URL.createObjectURL(new Blob([fileText(col)], { type: 'text/javascript' }));
    h('a', { href: url, download: COLLECTIONS[col].file }).click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast(`Downloaded ${COLLECTIONS[col].file}. Replace the file on your web host to publish it.`, 'ok');
  }

  function startPublish() {
    const dirty = Object.keys(COLLECTIONS).filter(isDirty);
    if (!dirty.length || dirty.some(blockingIssues)) return;
    $('publishSummary').textContent = 'This will update ' + dirty.map(c => COLLECTIONS[c].file).join(' and ') +
      ` on ${state.gh.owner}/${state.gh.repo} (${state.gh.branch}).`;
    $('commitMsg').value = 'Update ' + dirty.map(c => COLLECTIONS[c].label.toLowerCase()).join(' & ') + ' via admin';
    const dlg = $('publishDialog');
    dlg.returnValue = '';
    dlg.showModal();
    dlg.addEventListener('close', async function onClose() {
      dlg.removeEventListener('close', onClose);
      if (dlg.returnValue === 'ok') await publish(dirty, $('commitMsg').value.trim() || 'Update content via admin');
    });
  }

  async function publish(cols, message) {
    const btn = $('publishBtn');
    btn.disabled = true;
    btn.textContent = 'Publishing…';
    let done = 0;
    try {
      for (const col of cols) {
        const file = COLLECTIONS[col].file;
        const remote = await ghGetFile(file);
        if (remote.sha !== state.sha[col] &&
          !confirm(`${file} was changed on GitHub since you opened the editor (by someone else or another tab). Overwrite those changes?`)) {
          continue;
        }
        const text = fileText(col);
        state.sha[col] = await ghPutFile(file, new TextEncoder().encode(text), message, remote.sha);
        state.original[col] = JSON.stringify(state.data[col]);
        lsSet(localStorage, draftKey(col), null);
        done++;
      }
      if (done) toast('Published! The live site updates after the next deploy (usually within a minute or two).', 'ok');
    } catch (err) {
      toast('Publish failed: ' + err.message, 'error');
    } finally {
      btn.textContent = 'Publish';
      updateDirty();
    }
  }

  // ── Wire up ──────────────────────────────────────────────
  document.querySelectorAll('.tabs [data-col]').forEach(t => t.addEventListener('click', () => {
    state.col = t.dataset.col;
    state.idTouched = true;
    $('search').value = '';
    renderAll();
  }));
  $('search').addEventListener('input', renderList);
  $('addBtn').addEventListener('click', addItem);
  $('downloadBtn').addEventListener('click', download);
  $('publishBtn').addEventListener('click', startPublish);
  $('previewPageBtn').addEventListener('click', openPreview);
  $('themeBtn').addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
    dark ? document.documentElement.setAttribute('data-theme', 'dark') : document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) { /* ignore */ }
  });
  $('signOutBtn').addEventListener('click', () => {
    if (Object.keys(COLLECTIONS).some(isDirty) && !confirm('You have unpublished changes (kept as a draft in this browser). Sign out anyway?')) return;
    lsSet(sessionStorage, AUTH_KEY, null);
    lsSet(localStorage, AUTH_KEY, null);
    location.reload();
  });
  window.addEventListener('beforeunload', e => {
    if (!$('app').hidden && Object.keys(COLLECTIONS).some(isDirty)) { e.preventDefault(); e.returnValue = ''; }
  });

  initGate();
})();
