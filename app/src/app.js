(function () {
  const VERSION = '2.5.0';
  const KEY = 'myora.v1';
  const NS = 'http://www.w3.org/2000/svg';

  const T = {
    en: {
      powered: 'Powered by Nova', menu: 'Menu',
      tabBody: 'Body', tabExercises: 'Exercises', tabSettings: 'Settings', tabAbout: 'About',
      ready: 'Ready', recovering: 'Recovering', front: 'Front', back: 'Back',
      emptyTitle: 'Tap a muscle', emptyText: 'See what it does, how to train it, and log your session.',
      recTitle: 'Recovering now', recNone: 'Nothing is recovering. Every muscle is ready.',
      readyIn: 'Ready in {t}', trainedAgo: '{t} ago', readyToTrain: 'Ready to train',
      trained: 'I trained it', again: 'Again', undo: 'Undo', close: 'Close',
      exTitle: 'Top exercises', zoomIn: 'Zoom in', zoomOut: 'Zoom out', zoomFit: 'Fit', more: 'More', share: 'Share my body map', shareTitle: 'Share my body map', shareBtn: 'Share', shareSave: 'Save image', shareCopy: 'Copy', shareCopied: 'Copied', shareSaved: 'Saved', shareFail: 'That did not work. Try saving the image.',
      styleTitle: 'Exercise illustrations', styleText: 'How the exercise animations look.', styleNew: 'Detailed', styleOld: 'Simple',
      language: 'Language', theme: 'Theme', light: 'Light', system: 'System', dark: 'Dark',
      resetTitle: 'Reset recovery', resetText: 'Every muscle goes back to ready.', resetBtn: 'Reset all',
      resetAsk: 'Reset every muscle?', resetAskText: 'All recovery timers will be cleared.', cancel: 'Cancel', confirm: 'Reset',
      version: 'Version', aboutText: 'Tap the muscles you train. Each one turns red, then recovers over {h} hours.',
      search: 'Search exercises', allMuscles: 'All muscles', anyEq: 'All', pickMuscle: 'Choose a muscle', count: '{n} exercises', count1: '1 exercise',
      noResults: 'No exercise found', noResultsText: 'Try another word or remove a filter.', clear: 'Clear filters', seeAll: 'See all {n}',
      main: 'Main muscles', also: 'Also works', equipment: 'Equipment',
      restTitle: 'Rest time', restText: 'How long a trained muscle takes to be ready again.', less: 'Less', moreTime: 'More', madeBy: 'Made by NovaFox', studioSub: 'More apps and games on novafox.fr',
      eq: { barbell: 'Barbell', ezbar: 'EZ bar', trapbar: 'Trap bar', dumbbell: 'Dumbbells', kettlebell: 'Kettlebell', cable: 'Cable', machine: 'Machine', bodyweight: 'Bodyweight', bar: 'Pull-up bar', dipbars: 'Dip bars', bench: 'Bench', band: 'Band', rope: 'Jump rope', wheel: 'Ab wheel', box: 'Box', plate: 'Plate', sled: 'Sled', battle: 'Battle ropes', roller: 'Wrist roller', other: 'Other' }
    },
    fr: {
      powered: 'Propulsé par Nova', menu: 'Menu',
      tabBody: 'Corps', tabExercises: 'Exercices', tabSettings: 'Réglages', tabAbout: 'À propos',
      ready: 'Prêt', recovering: 'En récupération', front: 'Face', back: 'Dos',
      emptyTitle: 'Touche un muscle', emptyText: 'Découvre son rôle, comment le travailler, et note ta séance.',
      recTitle: 'En récupération', recNone: 'Rien en récupération. Tous les muscles sont prêts.',
      readyIn: 'Prêt dans {t}', trainedAgo: 'Il y a {t}', readyToTrain: 'Prêt à être entraîné',
      trained: 'Je l’ai entraîné', again: 'Encore', undo: 'Annuler', close: 'Fermer',
      exTitle: 'Exercices clés', zoomIn: 'Zoomer', zoomOut: 'Dézoomer', zoomFit: 'Ajuster', more: 'Plus', share: 'Partager ma carte', shareTitle: 'Partager ma carte', shareBtn: 'Partager', shareSave: 'Enregistrer', shareCopy: 'Copier', shareCopied: 'Copiée', shareSaved: 'Enregistrée', shareFail: 'Ça n’a pas marché. Essaie d’enregistrer l’image.',
      styleTitle: 'Illustrations des exercices', styleText: 'L’apparence des animations d’exercices.', styleNew: 'Détaillées', styleOld: 'Simples',
      language: 'Langue', theme: 'Thème', light: 'Clair', system: 'Système', dark: 'Sombre',
      resetTitle: 'Réinitialiser', resetText: 'Tous les muscles redeviennent prêts.', resetBtn: 'Tout réinitialiser',
      resetAsk: 'Réinitialiser tous les muscles ?', resetAskText: 'Tous les temps de récupération seront effacés.', cancel: 'Annuler', confirm: 'Réinitialiser',
      version: 'Version', aboutText: 'Touche les muscles que tu entraînes. Chacun passe en rouge, puis récupère en {h} heures.',
      search: 'Rechercher un exercice', allMuscles: 'Tous les muscles', anyEq: 'Tout', pickMuscle: 'Choisis un muscle', count: '{n} exercices', count1: '1 exercice',
      noResults: 'Aucun exercice trouvé', noResultsText: 'Essaie un autre mot ou retire un filtre.', clear: 'Effacer les filtres', seeAll: 'Voir les {n}',
      main: 'Muscles principaux', also: 'Travaille aussi', equipment: 'Matériel',
      restTitle: 'Temps de repos', restText: 'Le temps qu’il faut à un muscle entraîné pour être de nouveau prêt.', less: 'Moins', moreTime: 'Plus', madeBy: 'Réalisé par NovaFox', studioSub: 'D’autres applis et jeux sur novafox.fr',
      eq: { barbell: 'Barre', ezbar: 'Barre EZ', trapbar: 'Trap bar', dumbbell: 'Haltères', kettlebell: 'Kettlebell', cable: 'Poulie', machine: 'Machine', bodyweight: 'Poids du corps', bar: 'Barre de traction', dipbars: 'Barres parallèles', bench: 'Banc', band: 'Élastique', rope: 'Corde à sauter', wheel: 'Roue abdominale', box: 'Box', plate: 'Disque', sled: 'Traîneau', battle: 'Cordes ondulatoires', roller: 'Rouleau de poignets', other: 'Autre' }
    }
  };

  const state = load();
  let selected = null;
  let exIndex = 0;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}');
      return { trained: s.trained || {}, lang: s.lang || ((navigator.language || '').startsWith('fr') ? 'fr' : 'en'), theme: s.theme || 'system', style: s.style || 'detailed', rest: s.rest || 48 };
    } catch (e) { return { trained: {}, lang: 'en', theme: 'system', style: 'detailed', rest: 48 }; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { } }

  function log(level, msg) {
    if (!/^(localhost|127.0.0.1)$/.test(location.hostname)) return;
    try { fetch('api/log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ level, msg }) }).catch(() => { }); } catch (e) { }
  }
  window.addEventListener('error', e => log('error', e.message + ' ' + (e.filename || '') + ':' + (e.lineno || '')));

  const t = k => T[state.lang][k] || T.en[k] || k;
  const rec = () => state.rest * 3600 * 1000;
  const M = k => window.MUSCLES[k][state.lang];

  function remaining(k) {
    const at = state.trained[k];
    if (!at) return 0;
    const r = at + rec() - Date.now();
    if (r <= 0) { delete state.trained[k]; save(); return 0; }
    return r;
  }

  function dur(ms) {
    const min = Math.max(1, Math.round(ms / 60000));
    if (min < 60) return min + ' min';
    return Math.round(min / 60) + ' h';
  }

  function applyTheme() {
    const r = document.documentElement;
    if (state.theme === 'system') r.removeAttribute('data-theme');
    else r.setAttribute('data-theme', state.theme);
    if (state.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches) r.setAttribute('data-theme', 'dark');
    document.querySelector('meta[name=theme-color]').setAttribute('content', r.getAttribute('data-theme') === 'dark' ? '#16191D' : '#F5F3EF');
  }
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

  function applyLang() {
    document.documentElement.lang = state.lang;
    $$('[data-t]').forEach(el => { el.textContent = t(el.dataset.t).replace('{h}', state.rest); });
    $$('[data-t-label]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.tLabel)); });
    $$('.muscle').forEach(p => p.setAttribute('aria-label', M(p.dataset.m).name));
    $('#ver').textContent = VERSION;
    $$('#langSeg button').forEach(b => b.classList.toggle('active', b.dataset.v === state.lang));
    $$('#themeSeg button').forEach(b => b.classList.toggle('active', b.dataset.v === state.theme));
    $$('#styleSeg button').forEach(b => b.classList.toggle('active', b.dataset.v === state.style));
    $('#restVal').textContent = state.rest + ' h';
    $('#libSearch').placeholder = t('search');
    renderPanel();
    renderLib();
  }

  function buildFigure(view) {
    const data = window.BODY[view];
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', data.viewBox);
    svg.setAttribute('role', 'group');
    const skin = document.createElementNS(NS, 'path');
    skin.setAttribute('d', data.skin);
    skin.setAttribute('class', 'skin');
    svg.appendChild(skin);
    const seen = new Set();
    for (const [k, d] of data.muscles) {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      p.setAttribute('class', 'muscle');
      p.dataset.m = k;
      p.setAttribute('role', 'button');
      if (!seen.has(k)) { p.setAttribute('tabindex', '0'); seen.add(k); }
      svg.appendChild(p);
    }
    $('#fig-' + view).appendChild(svg);
  }

  const level = k => { const r = remaining(k); return r > 0 ? 0.45 + 0.55 * (r / rec()) : 0; };

  function paint() {
    $$('.muscle').forEach(p => {
      const k = p.dataset.m;
      const f = level(k);
      if (f > 0) {
        const pct = Math.round(100 * f);
        p.style.fill = `color-mix(in srgb, var(--trained) ${pct}%, var(--muscle))`;
        p.classList.add('trained');
      } else {
        p.style.fill = '';
        p.classList.remove('trained');
      }
      p.classList.toggle('sel', k === selected);
    });
  }

  function select(k) {
    if (k !== selected) exIndex = 0;
    selected = k;
    if (k) {
      const fig = $('#figures');
      if (!window.BODY[fig.dataset.side].muscles.some(x => x[0] === k)) setSide(fig.dataset.side === 'front' ? 'back' : 'front');
    }
    if (!k) sheetFull = false;
    paint();
    renderPanel(true);
    requestAnimationFrame(() => { fitFigures(); if (k) focusMuscle(k); });
    setTimeout(fitFigures, 320);
  }

  function icon(name) {
    const d = {
      check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
      undo: '<path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12"/>',
      close: '<path d="M6 6l12 12M18 6L6 18"/>',
      next: '<path d="M9 6l6 6-6 6"/>',
      down: '<path d="M6 9l6 6 6-6"/>',
      search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
      body: '<circle cx="12" cy="4.6" r="2.3"/><path d="M5.5 7.5l6.5 4.5 6.5-4.5"/><path d="M12 12v4.5"/><path d="M12 16.5l-3 4.5M12 16.5l3 4.5"/>',
      minus: '<path d="M6 12h12"/>',
      plus: '<path d="M12 6v12M6 12h12"/>'
    }[name];
    return `<svg viewBox="0 0 24 24">${d}</svg>`;
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  function renderPanel(fresh) {
    const el = $('#panel');
    el.classList.toggle('open', !!selected);
    $('#layout').classList.toggle('open', !!selected);
    if (!selected) {
      el.dataset.k = '';
      const list = Object.keys(window.MUSCLES).map(k => [k, remaining(k)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
      el.innerHTML = `
        <button class="grab" id="grab" aria-label="${esc(t('more'))}"><i></i></button>
        <div class="empty"><img src="assets/nova-icon.svg" alt=""><div><h2>${esc(t('emptyTitle'))}</h2><p>${esc(t('emptyText'))}</p></div></div>
        <h3 class="label rec-title">${esc(t('recTitle'))}</h3>
        ${list.length ? `<div class="rec-list" data-peek>${list.map(([k, r]) => `<button class="rec" data-k="${k}"><i class="dot"></i><span class="rn">${esc(M(k).name)}</span><span class="rt"><span class="rt-pre">${esc(t('readyIn').split('{t}')[0])}</span>${esc(dur(r))}</span></button>`).join('')}</div>` : `<p class="rec-none" data-peek>${esc(t('recNone'))}</p>`}`;
      el.querySelectorAll('.rec').forEach(b => b.addEventListener('click', () => select(b.dataset.k)));
      bindGrab();
      layoutSheet();
      return;
    }
    const m = window.MUSCLES[selected];
    const L = m[state.lang];
    const r = remaining(selected);
    const on = r > 0;
    const statusHtml = `
      <div class="status-row">
        <div class="status-info">
          <span class="chip ${on ? 'recovering' : 'ready'}"><i class="dot"></i>${esc(on ? t('readyIn').replace('{t}', dur(r)) : t('readyToTrain'))}</span>
          ${on ? `<div class="status-sub">${esc(t('trainedAgo').replace('{t}', dur(rec() - r)))}</div>` : ''}
        </div>
        <div class="actions">
          ${on ? `<button class="btn ghost square" id="undoBtn" title="${esc(t('undo'))}" aria-label="${esc(t('undo'))}">${icon('undo')}</button>` : ''}
          <button class="btn primary" id="markBtn">${icon('check')}${esc(on ? t('again') : t('trained'))}</button>
        </div>
      </div>
      ${on ? `<div class="bar"><i style="width:${(100 * (1 - r / rec())).toFixed(1)}%"></i></div>` : ''}`;
    if (!fresh && el.dataset.k === selected && el.querySelector('.status')) {
      el.querySelector('.status').innerHTML = statusHtml;
      bindStatus();
      layoutSheet();
      return;
    }
    el.dataset.k = selected;
    el.innerHTML = `
      <button class="grab" id="grab" aria-label="${esc(t('more'))}"><i></i></button>
      <div class="d-head">
        <div>
          <div class="label">${esc(L.group)}</div>
          <h2 class="d-name">${esc(L.name)}</h2>
          <div class="d-latin">${esc(m.latin)}</div>
        </div>
        <button class="icon-btn d-close" id="closeBtn" aria-label="${esc(t('close'))}">${icon('close')}</button>
      </div>
      <div class="status">${statusHtml}</div>
      <p class="d-about">${esc(L.about)}</p>
      <div class="ex-block">
        <div class="ex-top" data-peek="2"><h3 class="label ex-label">${esc(t('exTitle'))}</h3><button class="see-all" id="seeAll">${esc(t('seeAll').replace('{n}', forMuscle(selected).length))}${icon('next')}</button></div>
        <div class="ex-stage" id="exStage"></div>
        <p class="ex-cue" id="exCue"></p>
        <div class="ex-pick">${m.ex.map((x, i) => `<button class="ex-opt" data-i="${i}"><span class="ex-num">${i + 1}</span><span class="ex-name">${esc(window.EXERCISES[x][state.lang][0])}</span><span class="ex-eq">${esc(eqName(mainEq(x)))}</span></button>`).join('')}</div>
      </div>`;
    el.scrollTop = 0;
    el.querySelectorAll('.ex-opt').forEach(b => b.addEventListener('click', () => { exIndex = +b.dataset.i; showExercise(); }));
    $('#closeBtn').addEventListener('click', () => select(null));
    $('#seeAll').addEventListener('click', e => { e.stopPropagation(); openLib(selected); });
    el.querySelector('.ex-label').addEventListener('click', () => { if (isPhone() && !sheetFull) setSheet(true); });
    showExercise();
    bindStatus();
    bindGrab();
    layoutSheet();
  }

  let sheetFull = false;
  const isPhone = () => window.matchMedia('(max-width: 720px)').matches;

  function layoutSheet() {
    const lay = $('#layout'), el = $('#panel');
    if (!isPhone()) { el.style.height = ''; el.classList.remove('full'); lay.style.removeProperty('--peek'); return; }
    const H = lay.clientHeight;
    const end = el.querySelector('[data-peek]');
    let peek = end ? end.offsetTop + Math.min(end.offsetHeight, 46) + (+end.dataset.peek || 14) : 150;
    peek = Math.round(Math.min(peek, H * 0.5));
    const full = Math.round(Math.max(peek, H * 0.88));
    el.style.height = (sheetFull ? full : peek) + 'px';
    el.classList.toggle('full', sheetFull);
    lay.style.setProperty('--peek', peek + 'px');
  }

  function setSheet(full) {
    sheetFull = full;
    const el = $('#panel');
    if (!full) el.scrollTop = 0;
    layoutSheet();
  }

  function bindGrab() {
    const g = $('#grab');
    if (!g) return;
    let y0 = null;
    g.addEventListener('pointerdown', e => { y0 = e.clientY; });
    g.addEventListener('pointerup', e => {
      if (y0 == null) return;
      const dy = e.clientY - y0;
      y0 = null;
      if (Math.abs(dy) < 8) setSheet(!sheetFull);
      else setSheet(dy < 0);
    });
  }

  function showExercise() {
    const m = window.MUSCLES[selected];
    const x = m.ex[exIndex];
    illustrate($('#exStage'), x, [selected]);
    $('#exCue').textContent = window.EXERCISES[x][state.lang][1];
    $$('.ex-opt').forEach(b => b.classList.toggle('active', +b.dataset.i === exIndex));
  }

  function fitFigures() {
    const map = $('#map'), fig = $('#figures'), zm = $('#zoom');
    const w = fig.clientWidth, h = fig.clientHeight;
    if (!w || !h) return;
    const ratio = 1008 / 2546, gap = parseFloat(getComputedStyle(zm).columnGap) || 0;
    const capH = 34;
    const twoH = Math.min(h - capH, (w - gap) / 2 / ratio);
    const single = isPhone() || twoH < (h - capH) * 0.8;
    map.classList.toggle('single', single);
    const fh = single ? Math.min(h, w / ratio) : twoH;
    $$('.fig-svg').forEach(el => { el.style.height = Math.floor(fh) + 'px'; el.style.width = Math.floor(fh * ratio) + 'px'; });
    zClamp(); zApply();
    layoutSheet();
  }

  const Z = { s: 1, x: 0, y: 0 };
  let moved = false;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function zApply(anim) {
    const zm = $('#zoom');
    zm.classList.toggle('anim', !!anim);
    zm.style.transform = `translate(${Z.x.toFixed(1)}px, ${Z.y.toFixed(1)}px) scale(${Z.s.toFixed(3)})`;
    $('#map').classList.toggle('zoomed', Z.s > 1.02);
  }

  function zClamp() {
    const f = $('#figures');
    const W = f.clientWidth, H = f.clientHeight;
    Z.s = clamp(Z.s, 1, 4);
    Z.x = clamp(Z.x, W * (1 - Z.s), 0);
    Z.y = clamp(Z.y, H * (1 - Z.s), 0);
  }

  function zoomAt(px, py, k, anim) {
    const s2 = clamp(Z.s * k, 1, 4), r = s2 / Z.s;
    Z.x = px - (px - Z.x) * r;
    Z.y = py - (py - Z.y) * r;
    Z.s = s2;
    zClamp(); zApply(anim);
  }

  function zoomCenter(k) {
    const f = $('#figures');
    zoomAt(f.clientWidth / 2, f.clientHeight / 2, k, true);
  }

  function zReset() { Z.s = 1; Z.x = 0; Z.y = 0; zApply(true); }

  function focusMuscle(k) {
    if (Z.s <= 1.02) return;
    const side = $('#figures').dataset.side;
    const p = $(`#fig-${side} .muscle[data-m="${k}"]`) || $(`.muscle[data-m="${k}"]`);
    if (!p) return;
    const f = $('#figures').getBoundingClientRect(), r = p.getBoundingClientRect();
    const cx = r.left + r.width / 2 - f.left, cy = r.top + r.height / 2 - f.top;
    if (cx > f.width * 0.15 && cx < f.width * 0.85 && cy > f.height * 0.15 && cy < f.height * 0.85) return;
    Z.x += f.width / 2 - cx;
    Z.y += f.height / 2 - cy;
    zClamp(); zApply(true);
  }

  function bindZoom() {
    const f = $('#figures');
    const pts = new Map();
    let start = null, pinch = null;
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    f.addEventListener('pointerdown', e => {
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 1) { start = { x: e.clientX, y: e.clientY, zx: Z.x, zy: Z.y }; moved = false; }
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: dist(a, b), m: mid(a, b) }; moved = true; }
    });
    window.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      const r = f.getBoundingClientRect();
      if (pts.size >= 2 && pinch) {
        const [a, b] = [...pts.values()];
        const d = dist(a, b), m = mid(a, b);
        Z.x += m[0] - pinch.m[0]; Z.y += m[1] - pinch.m[1];
        zoomAt(m[0] - r.left, m[1] - r.top, d / pinch.d);
        pinch = { d, m };
      } else if (start) {
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (!moved && Math.hypot(dx, dy) > 7) moved = true;
        if (moved && Z.s > 1.02) { Z.x = start.zx + dx; Z.y = start.zy + dy; zClamp(); zApply(); }
      }
    });
    const end = e => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (pts.size === 1) { const [p] = [...pts.values()]; start = { x: p[0], y: p[1], zx: Z.x, zy: Z.y }; }
      if (!pts.size) start = null;
    };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    f.addEventListener('wheel', e => {
      e.preventDefault();
      const r = f.getBoundingClientRect();
      zoomAt(e.clientX - r.left, e.clientY - r.top, Math.pow(1.0018, -e.deltaY));
    }, { passive: false });
    f.addEventListener('dblclick', e => {
      const r = f.getBoundingClientRect();
      if (Z.s > 1.6) zReset();
      else zoomAt(e.clientX - r.left, e.clientY - r.top, 2.4 / Z.s, true);
    });
    $$('#zoomCtl button').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.z === 'in') zoomCenter(1.5);
      else if (b.dataset.z === 'out') zoomCenter(1 / 1.5);
      else zReset();
    }));
  }

  function bindStatus() {
    const mark = $('#markBtn'), undo = $('#undoBtn');
    if (mark) mark.addEventListener('click', () => {
      state.trained[selected] = Date.now();
      save(); paint(); renderPanel();
      log('info', 'trained ' + selected);
    });
    if (undo) undo.addEventListener('click', () => {
      delete state.trained[selected];
      save(); paint(); renderPanel();
      log('info', 'undo ' + selected);
    });
  }

  function setSide(side) {
    $('#figures').dataset.side = side;
    $$('#sideToggle button').forEach(x => x.classList.toggle('active', x.dataset.side === side));
  }

  function bindFigures() {
    const tip = $('#tip');
    const fig = $('#figures');
    const group = (k, on) => $$('.muscle[data-m="' + k + '"]').forEach(p => p.classList.toggle('hover', on));
    let hk = null;
    fig.addEventListener('pointermove', e => {
      const p = e.target.closest('.muscle');
      const k = p ? p.dataset.m : null;
      if (k !== hk) { if (hk) group(hk, false); if (k) group(k, true); hk = k; }
      if (k && e.pointerType === 'mouse') {
        tip.textContent = M(k).name;
        tip.style.left = e.clientX + 'px';
        tip.style.top = e.clientY + 'px';
        tip.classList.add('on');
      } else tip.classList.remove('on');
    });
    fig.addEventListener('pointerleave', () => { if (hk) group(hk, false); hk = null; tip.classList.remove('on'); });
    const map = $('#map');
    map.addEventListener('pointerdown', e => { if (e.isPrimary) moved = false; }, true);
    map.addEventListener('click', e => {
      if (moved || e.target.closest('button, .seg')) return;
      const p = e.target.closest('.muscle');
      if (p) select(isPhone() && p.dataset.m === selected ? p.dataset.m : (p.dataset.m === selected ? null : p.dataset.m));
      else if (selected && !e.target.closest('.skin')) select(null);
      else if (isPhone() && sheetFull) setSheet(false);
    });
    fig.addEventListener('keydown', e => {
      const p = e.target.closest('.muscle');
      if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(p.dataset.m); }
    });
    $$('#sideToggle button').forEach(b => b.addEventListener('click', () => setSide(b.dataset.side)));
  }

  function bindShell() {
    const tabs = $('#tabs'), scrim = $('#scrim');
    const closeMenu = () => { tabs.classList.remove('open'); scrim.classList.remove('on'); };
    $('#menuBtn').addEventListener('click', () => { tabs.classList.add('open'); scrim.classList.add('on'); });
    scrim.addEventListener('click', closeMenu);
    $$('#tabs button').forEach(b => b.addEventListener('click', () => { goTab(b.dataset.tab); closeMenu(); }));
    $$('#langSeg button').forEach(b => b.addEventListener('click', () => { state.lang = b.dataset.v; save(); applyLang(); renderPanel(true); }));
    $$('#themeSeg button').forEach(b => b.addEventListener('click', () => { state.theme = b.dataset.v; save(); applyTheme(); applyLang(); }));
    $$('#styleSeg button').forEach(b => b.addEventListener('click', () => { state.style = b.dataset.v; save(); applyLang(); renderPanel(true); log('info', 'style ' + state.style); }));
    const modal = $('#modal');
    $('#resetAll').addEventListener('click', () => {
      $('#modalTitle').textContent = t('resetAsk');
      $('#modalText').textContent = t('resetAskText');
      $('#modalNo').textContent = t('cancel');
      $('#modalYes').textContent = t('confirm');
      modal.classList.add('on');
    });
    $('#modalNo').addEventListener('click', () => modal.classList.remove('on'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('on'); });
    $('#modalYes').addEventListener('click', () => {
      state.trained = {};
      save(); paint(); renderPanel(true);
      modal.classList.remove('on');
      log('info', 'reset all');
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { if ($('#xov').classList.contains('on')) { closeOv(); return; } modal.classList.remove('on'); closeMenu(); if (selected) select(null); }
    });
  }

  const X = k => window.EXERCISES[k];
  const eqName = q => t('eq')[q] || q;
  const mainEq = k => X(k).eq.find(q => q !== 'bench') || X(k).eq[0];
  const norm = v => String(v).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const motionKey = k => window.Motion.has(k) ? k : X(k).a;
  const lib = { q: '', muscle: null, eq: new Set() };
  let io = null;

  function forMuscle(m) {
    const all = Object.keys(window.EXERCISES);
    const top = window.MUSCLES[m].ex.filter(k => X(k));
    const pri = all.filter(k => !top.includes(k) && X(k).m.includes(m));
    const sec = all.filter(k => !top.includes(k) && !X(k).m.includes(m) && X(k).s.includes(m));
    return top.concat(pri, sec);
  }

  function buildDefs() {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'defs');
    svg.setAttribute('aria-hidden', 'true');
    let h = '<defs>';
    for (const v of ['front', 'back']) {
      const d = window.BODY[v];
      h += `<path id="bd-${v}-s" d="${d.skin}"/>`;
      d.muscles.forEach((m, i) => { h += `<path id="bd-${v}-${i}" d="${m[1]}"/>`; });
    }
    svg.innerHTML = h + '</defs>';
    document.body.appendChild(svg);
  }

  function bodyMap(pri, sec) {
    return ['front', 'back'].map(v => {
      const d = window.BODY[v];
      return `<svg class="mm" viewBox="${d.viewBox}" aria-hidden="true"><use href="#bd-${v}-s" class="mm-skin"/>${d.muscles.map((m, i) => `<use href="#bd-${v}-${i}" class="mm-m${pri.includes(m[0]) ? ' p' : sec.includes(m[0]) ? ' s' : ''}"/>`).join('')}</svg>`;
    }).join('');
  }

  function illustrate(stage, k, muscles) {
    const x = X(k), a = x.a, mo = motionKey(k);
    stage.innerHTML = '';
    const hasFig = window.Figure.list.includes(a), hasMo = window.Motion.has(mo);
    const useFig = hasFig && (state.style === 'classic' || !hasMo);
    stage.classList.toggle('as-map', !useFig && !hasMo);
    if (!useFig && !hasMo) { stage.innerHTML = `<div class="stage-map">${bodyMap(x.m, x.s)}</div>`; return false; }
    const svg = document.createElementNS(NS, 'svg');
    stage.appendChild(svg);
    const hl = muscles || x.m;
    if (useFig) window.Figure.mount(svg, a, [...new Set(hl.flatMap(m => window.MUSCLES[m].parts))], 0);
    else window.Motion.mount(svg, mo, hl, 0);
    return true;
  }

  function libItems() {
    const q = norm(lib.q.trim());
    let keys = lib.muscle ? forMuscle(lib.muscle) : Object.keys(window.EXERCISES);
    if (lib.eq.size) keys = keys.filter(k => X(k).eq.some(e => lib.eq.has(window.EQUIP.group[e])));
    if (q) {
      const words = q.split(/\s+/);
      keys = keys.filter(k => {
        const x = X(k);
        const hay = norm([x.en[0], x.fr[0], ...x.m.map(m => M(m).name), ...x.s.map(m => M(m).name), ...x.eq.map(eqName)].join(' '));
        return words.every(w => hay.includes(w));
      });
    }
    return keys;
  }

  function renderLib() {
    const list = $('#libList');
    const keys = libItems();
    $('#libCount').textContent = keys.length === 1 ? t('count1') : t('count').replace('{n}', keys.length);
    $('#libMuscleName').textContent = lib.muscle ? M(lib.muscle).name : t('allMuscles');
    $('#libMuscle').classList.toggle('on', !!lib.muscle);
    $('#libX').hidden = !lib.q;
    $('#libEq').innerHTML = window.EQUIP.groups.map(e => `<button class="fchip${lib.eq.has(e) ? ' on' : ''}" data-e="${e}">${esc(eqName(e))}</button>`).join('');
    if (io) io.disconnect();
    if (!keys.length) {
      list.innerHTML = `<div class="lib-empty"><img src="assets/nova-icon.svg" alt=""><h2>${esc(t('noResults'))}</h2><p>${esc(t('noResultsText'))}</p><button class="btn ghost" data-reset>${esc(t('clear'))}</button></div>`;
      return;
    }
    const card = k => {
      const x = X(k);
      return `<button class="xc" data-k="${k}"><span class="xc-art" data-k="${k}"></span><span class="xc-body"><span class="xc-name">${esc(x[state.lang][0])}</span><span class="xc-mus">${esc(x.m.map(m => M(m).name).join(', '))}</span><span class="xc-eq">${x.eq.map(e => `<i>${esc(eqName(e))}</i>`).join('')}</span></span></button>`;
    };
    if (!lib.muscle && !lib.q.trim()) {
      const groups = [];
      for (const k of keys) {
        const g = M(X(k).m[0]).group;
        let e = groups.find(x => x[0] === g);
        if (!e) groups.push(e = [g, []]);
        e[1].push(k);
      }
      const order = ['chest_lower', 'latissimus_dorsi', 'front_delt', 'biceps_brachii', 'rectus_abdominis', 'quads', 'sternocleidomastoid'].map(m => M(m).group);
      groups.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
      list.innerHTML = groups.map(([g, ks]) => `<h2 class="lib-sec">${esc(g)}<span>${ks.length}</span></h2>${ks.map(card).join('')}`).join('');
    } else list.innerHTML = keys.map(card).join('');
    const fill = el => {
      if (el.firstChild) return;
      const svg = document.createElementNS(NS, 'svg');
      el.appendChild(svg);
      window.Motion.still(svg, motionKey(el.dataset.k), X(el.dataset.k).m);
    };
    if (!window.IntersectionObserver) { list.querySelectorAll('.xc-art').forEach(fill); return; }
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fill(e.target); io.unobserve(e.target); } }), { root: $('#view-exercises'), rootMargin: '900px 0px' });
    list.querySelectorAll('.xc-art').forEach(el => io.observe(el));
  }

  function openOv(html, kind) {
    const ov = $('#xov'), box = $('#xovBox');
    box.className = 'xov-box ov-' + kind;
    box.innerHTML = html;
    box.scrollTop = 0;
    ov.classList.add('on');
    box.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeOv));
  }
  function closeOv() { $('#xov').classList.remove('on'); $('#xovBox').innerHTML = ''; }

  function mchip(m, c) { return `<button class="mchip ${c}" data-m="${m}"><i></i>${esc(M(m).name)}</button>`; }

  function openEx(k) {
    const x = X(k);
    openOv(`
      <div class="xd-stage" id="xdStage"></div>
      <div class="xd-body">
        <div class="xd-head">
          <h2 class="xd-name">${esc(x[state.lang][0])}</h2>
          <button class="icon-btn" data-close aria-label="${esc(t('close'))}">${icon('close')}</button>
        </div>
        <p class="xd-cue">${esc(x[state.lang][1])}</p>
        <div class="xd-mus">
          <div class="xd-map">${bodyMap(x.m, x.s)}</div>
          <div class="xd-groups">
            <div class="label">${esc(t('main'))}</div>
            <div class="mchips">${x.m.map(m => mchip(m, 'p')).join('')}</div>
            ${x.s.length ? `<div class="label">${esc(t('also'))}</div><div class="mchips">${x.s.map(m => mchip(m, 's')).join('')}</div>` : ''}
            <div class="label">${esc(t('equipment'))}</div>
            <div class="xd-eq">${x.eq.map(e => `<span class="tag">${esc(eqName(e))}</span>`).join('')}</div>
          </div>
        </div>
      </div>`, 'ex');
    const anim = illustrate($('#xdStage'), k, x.m);
    $('#xovBox').classList.toggle('no-anim', !anim);
    $('#xovBox').querySelectorAll('.mchip').forEach(b => b.addEventListener('click', () => { closeOv(); setLibMuscle(b.dataset.m); }));
    log('info', 'exercise ' + k);
  }

  function openPicker() {
    const groups = [];
    for (const k of Object.keys(window.MUSCLES)) {
      const g = M(k).group;
      let e = groups.find(x => x[0] === g);
      if (!e) groups.push(e = [g, []]);
      e[1].push(k);
    }
    openOv(`
      <div class="pk-head"><h2>${esc(t('pickMuscle'))}</h2><button class="icon-btn" data-close aria-label="${esc(t('close'))}">${icon('close')}</button></div>
      <button class="pk-all${lib.muscle ? '' : ' on'}" data-m="">${icon('body')}<span>${esc(t('allMuscles'))}</span><span class="n">${Object.keys(window.EXERCISES).length}</span></button>
      ${groups.map(([g, ks]) => `<div class="pk-group"><div class="label">${esc(g)}</div><div class="pk-grid">${ks.map(k => `<button class="pk-m${lib.muscle === k ? ' on' : ''}" data-m="${k}"><span>${esc(M(k).name)}</span><span class="n">${forMuscle(k).length}</span></button>`).join('')}</div></div>`).join('')}`, 'pick');
    $('#xovBox').querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { closeOv(); setLibMuscle(b.dataset.m || null); }));
  }

  function setLibMuscle(m) {
    lib.muscle = m;
    renderLib();
    $('#view-exercises').scrollTop = 0;
  }

  function openLib(m) {
    lib.q = ''; lib.eq.clear();
    $('#libSearch').value = '';
    goTab('exercises');
    setLibMuscle(m);
  }

  function bindLib() {
    const input = $('#libSearch');
    input.addEventListener('input', () => { lib.q = input.value; renderLib(); });
    $('#libX').addEventListener('click', () => { input.value = ''; lib.q = ''; renderLib(); input.focus(); });
    $('#libMuscle').addEventListener('click', e => { if (e.target.closest('#libMuscleX')) { setLibMuscle(null); return; } openPicker(); });
    $('#libEq').addEventListener('click', e => {
      const b = e.target.closest('.fchip');
      if (!b) return;
      const v = b.dataset.e;
      if (!v) lib.eq.clear();
      else if (lib.eq.has(v)) lib.eq.delete(v);
      else lib.eq.add(v);
      renderLib();
    });
    $('#libList').addEventListener('click', e => {
      if (e.target.closest('[data-reset]')) { input.value = ''; lib.q = ''; lib.muscle = null; lib.eq.clear(); renderLib(); return; }
      const c = e.target.closest('.xc');
      if (c) openEx(c.dataset.k);
    });
    const play = (e, on) => {
      const c = e.pointerType === 'mouse' && e.target.closest('.xc');
      if (!c || c.contains(e.relatedTarget)) return;
      const svg = c.querySelector('.xc-art svg'), k = c.dataset.k;
      if (svg) window.Motion[on ? 'mount' : 'still'](svg, motionKey(k), X(k).m);
    };
    $('#libList').addEventListener('pointerover', e => play(e, true));
    $('#libList').addEventListener('pointerout', e => play(e, false));
    $('#xov').addEventListener('click', e => { if (e.target.id === 'xov') closeOv(); });
    const step = d => { state.rest = clamp(state.rest + d, 12, 120); save(); applyLang(); paint(); renderPanel(); log('info', 'rest ' + state.rest); };
    $('#restMinus').addEventListener('click', () => step(-12));
    $('#restPlus').addEventListener('click', () => step(12));
  }

  let shareUrl = null;
  async function openShare() {
    let blob;
    try {
      blob = await window.ShareMap.render({
        level, front: t('front'), back: t('back'), ready: t('ready'), recovering: t('recovering'),
        date: new Date().toLocaleDateString(state.lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
      });
    } catch (e) { log('error', 'share ' + e.message); return; }
    const d = new Date(), two = n => String(n).padStart(2, '0');
    const file = new File([blob], `myora-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.png`, { type: 'image/png' });
    const canShare = !!(navigator.canShare && navigator.canShare({ files: [file] }));
    const canCopy = !canShare && !!(window.ClipboardItem && navigator.clipboard && navigator.clipboard.write);
    if (shareUrl) URL.revokeObjectURL(shareUrl);
    shareUrl = URL.createObjectURL(blob);
    openOv(`
      <div class="pk-head"><h2>${esc(t('shareTitle'))}</h2><button class="icon-btn" data-close aria-label="${esc(t('close'))}">${icon('close')}</button></div>
      <img class="sh-img" src="${shareUrl}" width="1080" height="1350" alt="">
      <p class="sh-msg" role="status" hidden></p>
      <div class="sh-actions">
        ${canCopy ? `<button class="btn ghost" id="shCopy">${esc(t('shareCopy'))}</button>` : ''}
        <button class="btn ${canShare ? 'ghost' : 'primary'}" id="shSave">${esc(t('shareSave'))}</button>
        ${canShare ? `<button class="btn primary" id="shGo">${esc(t('shareBtn'))}</button>` : ''}
      </div>`, 'share');
    const fail = e => {
      log('error', 'share ' + e.message);
      const m = $('.sh-msg');
      if (m) { m.textContent = t('shareFail'); m.hidden = false; }
    };
    $('#shSave').addEventListener('click', e => {
      const a = document.createElement('a');
      a.href = shareUrl; a.download = file.name;
      document.body.appendChild(a); a.click(); a.remove();
      e.currentTarget.textContent = t('shareSaved');
    });
    if (canCopy) $('#shCopy').addEventListener('click', e => {
      const b = e.currentTarget;
      navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(() => { b.textContent = t('shareCopied'); }, fail);
    });
    if (canShare) $('#shGo').addEventListener('click', () => {
      navigator.share({ files: [file] }).catch(e => { if (e.name !== 'AbortError') fail(e); });
    });
    log('info', 'share map');
  }

  function goTab(name) {
    $$('#tabs button').forEach(x => x.classList.toggle('active', x.dataset.tab === name));
    $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
    if (name === 'body') requestAnimationFrame(fitFigures);
  }

  applyTheme();
  buildDefs();
  buildFigure('front');
  buildFigure('back');
  bindFigures();
  bindZoom();
  bindShell();
  bindLib();
  $('#shareBtn').addEventListener('click', openShare);
  applyLang();
  paint();
  if (window.ResizeObserver) new ResizeObserver(fitFigures).observe($('#map'));
  window.addEventListener('resize', fitFigures);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitFigures(); layoutSheet(); });
  fitFigures();
  setInterval(() => { paint(); renderPanel(); }, 30000);
  log('info', 'start ' + VERSION);
  setTimeout(() => $('#boot').classList.add('done'), 650);
})();
