/* Spin-a-Team — game logic */
(function () {
  const $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  const FORMATIONS = {
    '4-3-3': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['CM', 27, 51], ['DM', 50, 57], ['CM', 73, 51], ['LW', 17, 25], ['ST', 50, 17], ['RW', 83, 25]],
    '4-4-2': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['LM', 13, 45], ['CM', 37, 51], ['CM', 63, 51], ['RM', 87, 45], ['ST', 36, 19], ['ST', 64, 19]],
    '4-2-3-1': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['DM', 36, 57], ['DM', 64, 57], ['LW', 16, 33], ['AM', 50, 37], ['RW', 84, 33], ['ST', 50, 15]],
    '3-5-2': [['GK', 50, 90], ['CB', 25, 74], ['CB', 50, 77], ['CB', 75, 74], ['LWB', 10, 48], ['CM', 31, 52], ['DM', 50, 59], ['CM', 69, 52], ['RWB', 90, 48], ['ST', 36, 19], ['ST', 64, 19]],
    '3-4-3': [['GK', 50, 90], ['CB', 25, 74], ['CB', 50, 77], ['CB', 75, 74], ['LM', 11, 48], ['CM', 37, 54], ['CM', 63, 54], ['RM', 89, 48], ['LW', 18, 24], ['ST', 50, 17], ['RW', 82, 24]],
    '4-1-2-1-2': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['DM', 50, 60], ['CM', 26, 48], ['CM', 74, 48], ['AM', 50, 35], ['ST', 36, 17], ['ST', 64, 17]],
    '4-3-3 F9': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['CM', 27, 51], ['DM', 50, 57], ['CM', 73, 51], ['LW', 17, 25], ['CF', 50, 24], ['RW', 83, 25]],
    '4-1-4-1': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['DM', 50, 61], ['LM', 13, 44], ['CM', 37, 47], ['CM', 63, 47], ['RM', 87, 44], ['ST', 50, 17]],
    '4-4-1-1': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['LM', 13, 48], ['CM', 37, 54], ['CM', 63, 54], ['RM', 87, 48], ['CF', 50, 33], ['ST', 50, 15]],
    '4-5-1': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['LM', 12, 45], ['CM', 30, 51], ['DM', 50, 58], ['CM', 70, 51], ['RM', 88, 45], ['ST', 50, 17]],
    '4-3-2-1': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['CM', 27, 55], ['DM', 50, 60], ['CM', 73, 55], ['AM', 32, 34], ['AM', 68, 34], ['ST', 50, 15]],
    '4-2-2-2': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['DM', 36, 58], ['DM', 64, 58], ['AM', 18, 37], ['AM', 82, 37], ['ST', 36, 17], ['ST', 64, 17]],
    '4-3-1-2': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['CM', 27, 55], ['DM', 50, 60], ['CM', 73, 55], ['AM', 50, 36], ['ST', 36, 17], ['ST', 64, 17]],
    '4-2-4': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['CM', 36, 53], ['CM', 64, 53], ['LW', 12, 27], ['ST', 38, 17], ['ST', 62, 17], ['RW', 88, 27]],
    '3-4-2-1': [['GK', 50, 90], ['CB', 25, 74], ['CB', 50, 77], ['CB', 75, 74], ['LWB', 10, 50], ['CM', 37, 56], ['CM', 63, 56], ['RWB', 90, 50], ['AM', 32, 33], ['AM', 68, 33], ['ST', 50, 15]],
    '3-4-1-2': [['GK', 50, 90], ['CB', 25, 74], ['CB', 50, 77], ['CB', 75, 74], ['LWB', 10, 50], ['CM', 37, 56], ['CM', 63, 56], ['RWB', 90, 50], ['AM', 50, 35], ['ST', 36, 17], ['ST', 64, 17]],
    '3-1-4-2': [['GK', 50, 90], ['CB', 25, 74], ['CB', 50, 77], ['CB', 75, 74], ['DM', 50, 61], ['LM', 12, 45], ['CM', 37, 47], ['CM', 63, 47], ['RM', 88, 45], ['ST', 36, 18], ['ST', 64, 18]],
    '5-3-2': [['GK', 50, 91], ['LWB', 10, 61], ['CB', 29, 72], ['CB', 50, 74], ['CB', 71, 72], ['RWB', 90, 61], ['CM', 27, 49], ['DM', 50, 55], ['CM', 73, 49], ['ST', 36, 18], ['ST', 64, 18]],
    '5-4-1': [['GK', 50, 91], ['LWB', 10, 61], ['CB', 29, 72], ['CB', 50, 74], ['CB', 71, 72], ['RWB', 90, 61], ['LM', 14, 43], ['CM', 38, 48], ['CM', 62, 48], ['RM', 86, 43], ['ST', 50, 17]],
    '5-2-3': [['GK', 50, 91], ['LWB', 10, 61], ['CB', 29, 72], ['CB', 50, 74], ['CB', 71, 72], ['RWB', 90, 61], ['CM', 36, 51], ['CM', 64, 51], ['LW', 18, 26], ['ST', 50, 17], ['RW', 82, 26]],
    '4-3-3 Attack': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['CM', 30, 55], ['CM', 70, 55], ['AM', 50, 41], ['LW', 17, 24], ['ST', 50, 16], ['RW', 83, 24]],
    '4-3-3 Defend': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['DM', 35, 59], ['DM', 65, 59], ['CM', 50, 47], ['LW', 17, 25], ['ST', 50, 17], ['RW', 83, 25]],
    '4-4-2 Holding': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['LM', 13, 46], ['DM', 37, 56], ['DM', 63, 56], ['RM', 87, 46], ['ST', 36, 19], ['ST', 64, 19]],
    '4-2-3-1 Wide': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['DM', 36, 58], ['DM', 64, 58], ['LM', 12, 40], ['AM', 50, 38], ['RM', 88, 40], ['ST', 50, 15]],
    '4-1-3-2': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['DM', 50, 61], ['LM', 13, 45], ['CM', 50, 47], ['RM', 87, 45], ['ST', 36, 18], ['ST', 64, 18]],
    '4-2-1-3': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['DM', 36, 58], ['DM', 64, 58], ['AM', 50, 42], ['LW', 17, 24], ['ST', 50, 16], ['RW', 83, 24]],
    '4-1-2-1-2 Wide': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['DM', 50, 61], ['LM', 13, 46], ['RM', 87, 46], ['AM', 50, 37], ['ST', 36, 17], ['ST', 64, 17]],
    '4-6-0': [['GK', 50, 90], ['LB', 14, 70], ['CB', 37, 75], ['CB', 63, 75], ['RB', 86, 70], ['DM', 36, 59], ['DM', 64, 59], ['LM', 12, 40], ['AM', 37, 37], ['AM', 63, 37], ['RM', 88, 40]],
    '3-4-3 Diamond': [['GK', 50, 90], ['CB', 25, 74], ['CB', 50, 77], ['CB', 75, 74], ['DM', 50, 60], ['LM', 12, 46], ['RM', 88, 46], ['AM', 50, 39], ['LW', 18, 22], ['ST', 50, 15], ['RW', 82, 22]],
    '3-5-1-1': [['GK', 50, 90], ['CB', 25, 74], ['CB', 50, 77], ['CB', 75, 74], ['LWB', 10, 50], ['CM', 30, 55], ['DM', 50, 60], ['CM', 70, 55], ['RWB', 90, 50], ['CF', 50, 33], ['ST', 50, 15]],
    '3-6-1': [['GK', 50, 90], ['CB', 25, 74], ['CB', 50, 77], ['CB', 75, 74], ['LWB', 10, 52], ['DM', 36, 60], ['DM', 64, 60], ['RWB', 90, 52], ['AM', 33, 37], ['AM', 67, 37], ['ST', 50, 16]],
    '3-2-4-1': [['GK', 50, 90], ['CB', 25, 74], ['CB', 50, 77], ['CB', 75, 74], ['DM', 36, 60], ['DM', 64, 60], ['LW', 12, 35], ['AM', 37, 38], ['AM', 63, 38], ['RW', 88, 35], ['ST', 50, 15]],
    '5-2-1-2': [['GK', 50, 91], ['LWB', 10, 61], ['CB', 29, 72], ['CB', 50, 74], ['CB', 71, 72], ['RWB', 90, 61], ['CM', 34, 51], ['CM', 66, 51], ['AM', 50, 37], ['ST', 36, 18], ['ST', 64, 18]],
    'W-M (3-2-2-3)': [['GK', 50, 90], ['CB', 25, 74], ['CB', 50, 77], ['CB', 75, 74], ['DM', 36, 60], ['DM', 64, 60], ['AM', 34, 40], ['AM', 66, 40], ['LW', 16, 22], ['ST', 50, 16], ['RW', 84, 22]],
    '2-3-5 Pyramid': [['GK', 50, 90], ['CB', 34, 75], ['CB', 66, 75], ['LM', 14, 53], ['CM', 50, 57], ['RM', 86, 53], ['LW', 10, 24], ['CF', 30, 28], ['ST', 50, 17], ['CF', 70, 28], ['RW', 90, 24]]
  };

  const state = {
    mode: null, formation: '4-3-3', rules: { noRepeat: true, respins: true, autoPick: false }, budget: null, spent: 0,
    slots: [], pool: [], current: null, respins: 2, selected: null, spinning: false, usedNames: new Set()
  };

  let store = {};
  try { store = JSON.parse(localStorage.getItem('sat-store') || '{}'); } catch (e) { store = {}; }
  const save = () => { try { localStorage.setItem('sat-store', JSON.stringify(store)); } catch (e) { } };
  if (store.formation && (FORMATIONS[store.formation] || store.formation === 'Random')) state.formation = store.formation;
  if (!Array.isArray(store.history)) store.history = [];
  if (store.budget !== undefined) state.budget = store.budget;
  const fmt = v => SAT.formatValue(v);
  const BUDGETS = [null, 100, 250, 500, 1000];
  function modeMin() { let m = Infinity; SAT.modes[state.mode].teams.forEach(t => t.players.forEach(p => { if (p.value < m) m = p.value; })); return m; }
  function left() { return state.budget == null ? Infinity : state.budget - state.spent; }
  function maxSpend() {
    if (state.budget == null) return Infinity;
    const remainingAfter = state.slots.filter(s => !s.player).length - 1;
    return left() - Math.max(0, remainingAfter) * modeMin();
  }
  const affordable = p => p.value <= maxSpend() + 1e-9;

  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1900); }
  function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id)); window.scrollTo(0, 0); }
  const ovrClass = v => v >= 88 ? 'elite' : v >= 83 ? 'gold' : v >= 77 ? 'silver' : v >= 70 ? 'bronze' : 'iron';
  const normName = n => n.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // ---------- HOME ----------
  function buildHome() {
    const grid = $('#modeGrid'); grid.innerHTML = '';
    SAT.order.forEach(key => {
      const m = SAT.modes[key];
      const teams = m.teams;
      const card = el('button', 'mode-card' + (key === 'classic' ? ' classic' : '') + (SAT.modes[key].era ? ' era' : '') + (key === state.mode ? ' sel' : ''));
      card.dataset.key = key;
      const preview = [0, 1, 2].map(i => teams[(i * 7 + 3) % teams.length]).map(t => `<span>${Shirt.svg(t.kit, 34)}</span>`).join('');
      card.innerHTML = SAT.modes[key].era ? `<div class="era-big">${SAT.modes[key].title.split(' ')[0]}</div><div class="mc-sub">Eras draft · ${teams.length} teams<br>${teams[0].season}–${teams[teams.length - 1].season}</div>` : `<div class="mc-shirts">${preview}</div><div class="mc-title">${m.title}</div><div class="mc-sub">${m.sub} · ${teams.length} teams</div>`;
      card.onclick = () => { document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('sel')); card.classList.add('sel'); state.mode = key; };
      grid.appendChild(card);
    });
    const fr = $('#formationRow'); fr.innerHTML = '';
    ['Random'].concat(Object.keys(FORMATIONS)).forEach(f => {
      const b = el('button', 'chip' + (f === state.formation ? ' on' : '') + (f === 'Random' ? ' rand' : ''), f === 'Random' ? '🎲 Random' : f);
      b.onclick = () => { state.formation = f; store.formation = f; save(); fr.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b)); };
      fr.appendChild(b);
    });
    const br = $('#budgetRow'); br.innerHTML = '';
    const opts = BUDGETS.slice(); if (state.budget != null && !opts.includes(state.budget)) opts.push(state.budget);
    opts.forEach(v => {
      const b = el('button', 'chip' + (state.budget === v ? ' on' : ''), v == null ? 'Off' : (v >= 1000 ? '€' + v / 1000 + 'bn' : '€' + v + 'm'));
      b.onclick = () => { state.budget = v; store.budget = v; save(); buildHome(); };
      br.appendChild(b);
    });
    const cb = el('button', 'chip', 'Custom…');
    cb.onclick = () => {
      const r = prompt('Budget in € millions (e.g. 350)', state.budget || 300);
      const v = parseFloat(r); if (!isNaN(v) && v > 0) { state.budget = Math.round(v * 10) / 10; store.budget = state.budget; save(); buildHome(); }
    };
    br.appendChild(cb);
    document.querySelectorAll('#rulesRow .chip').forEach(b => {
      const r = b.dataset.rule; b.classList.toggle('on', state.rules[r]);
      b.onclick = () => { state.rules[r] = !state.rules[r]; b.classList.toggle('on', state.rules[r]); };
    });
  }

  // ---------- DRAFT ----------
  function startDraft() {
    if (!state.mode) { toast('Pick a mode first'); return; }
    const m = SAT.modes[state.mode];
    const keys = Object.keys(FORMATIONS);
    state.activeFormation = state.formation === 'Random' ? keys[Math.floor(Math.random() * keys.length)] : state.formation;
    if (state.formation === 'Random') toast('🎲 Formation: ' + state.activeFormation);
    state.slots = FORMATIONS[state.activeFormation].map(([pos, x, y], i) => ({ i, pos, x, y, player: null }));
    state.pool = m.teams.slice();
    state.current = null; state.selected = null; state.usedNames = new Set();
    state.respins = state.rules.respins ? 2 : 0; state.spent = 0;
    $('#modeTitle').textContent = m.title + ' · ' + state.activeFormation;
    buildReel(null);
    renderSlots(); updateHud();
    $('#spinBtn').disabled = false; $('#spinBtn').textContent = 'SPIN';
    show('draft');
  }

  function renderSlots() {
    const wrap = $('#slots'); wrap.innerHTML = '';
    state.slots.forEach(s => {
      const d = el('button', 'slot');
      d.style.left = s.x + '%'; d.style.top = s.y + '%';
      if (s.player) {
        const p = s.player, eff = Ratings.effective(p, s.pos), f = Ratings.fit(p.pos, s.pos);
        d.classList.add('filled', 'fit-' + f.fit);
        d.innerHTML = `<div class="slot-shirt">${Shirt.svg(p.kit, 40)}<b class="slot-ovr ${ovrClass(eff)}">${eff}</b></div><div class="slot-name">${shortName(p.name)}</div><div class="slot-pos">${s.pos}</div>`;
        d.onclick = () => openCard(p, s.pos);
      } else {
        let extra = '';
        if (state.selected) {
          const f = Ratings.fit(state.selected.pos, s.pos);
          d.classList.add('target', 'fit-' + f.fit);
          extra = `<b class="slot-proj">${Ratings.effective(state.selected, s.pos)}</b>`;
          d.onclick = () => placeSelected(s);
        } else d.onclick = () => { if (!state.current) toast('Spin to get a club'); else openSheet(); };
        d.innerHTML = `<div class="slot-empty">${s.pos}${extra}</div>`;
      }
      wrap.appendChild(d);
    });
  }

  function shortName(n) {
    const parts = n.split(' ');
    if (parts.length === 1) return n;
    const particles = ['de', 'van', 'von', 'da', 'di', 'dos', 'del', 'den', 'le', 'la', 'al', 'el', 'ter', 'mac'];
    let i = parts.length - 1;
    while (i > 0 && particles.includes(parts[i - 1].toLowerCase())) i--;
    const last = parts.slice(i).join(' ');
    return last.length > 13 ? last.slice(0, 12) + '.' : last;
  }

  function teamStats() {
    const filled = state.slots.filter(s => s.player);
    if (!filled.length) return { ovr: null, chem: null };
    const effs = filled.map(s => Ratings.effective(s.player, s.pos));
    const mean = effs.reduce((a, b) => a + b, 0) / effs.length;
    // FUT-style: players above the mean pull the rating up a little
    const boost = effs.reduce((a, v) => a + Math.max(0, v - mean), 0) / 11;
    const chemPts = filled.reduce((a, s) => a + Ratings.fit(s.player.pos, s.pos).chem, 0);
    return { ovr: Math.round(mean + boost * 0.5), chem: Math.round(chemPts / 33 * 100), n: filled.length };
  }
  function updateHud() {
    const st = teamStats();
    $('#pickCount').textContent = state.slots.filter(s => s.player).length;
    $('#teamOvr').textContent = st.ovr == null ? '–' : st.ovr;
    $('#teamChem').textContent = st.chem == null ? '–' : st.chem;
    $('#respinLeft').textContent = state.respins;
    $('#budgetHud').style.display = state.budget == null ? 'none' : '';
    if (state.budget != null) $('#budgetLeft').textContent = fmt(Math.max(0, left()));
    $('#respinBtn').disabled = !(state.current && state.respins > 0 && !state.spinning);
  }

  // ---------- REEL / SPIN ----------
  const CARD_W = 118;
  function reelCard(t) {
    const c = el('div', 'reel-card');
    c.innerHTML = `${Shirt.svg(t.kit, 70)}<div class="rc-name">${t.name}</div>${t.season ? `<div class="rc-season">${t.season}</div>` : ''}`;
    return c;
  }
  function buildReel(target) {
    const strip = $('#reelStrip'); strip.innerHTML = ''; strip.style.transition = 'none'; strip.style.transform = 'translateX(0)';
    const src = state.pool.length ? state.pool : SAT.modes[state.mode].teams;
    const n = 34;
    const items = [];
    for (let i = 0; i < n; i++) items.push(src[Math.floor(Math.random() * src.length)]);
    if (target) items[n - 4] = target; else items[2] = { name: 'Press SPIN', kit: { p: 'plain', a: '#1e293b', s: '#1e293b', c: '#334155' } };
    items.forEach(t => strip.appendChild(reelCard(t)));
    if (!target) { centerOn(2, false); }
    return n - 4;
  }
  function centerOn(idx, animate) {
    const strip = $('#reelStrip'), win = document.querySelector('.reel-window');
    const offset = idx * CARD_W - (win.clientWidth / 2 - CARD_W / 2);
    strip.style.transition = animate ? 'transform 2.6s cubic-bezier(.12,.72,.18,1)' : 'none';
    strip.style.transform = `translateX(${-offset}px)`;
  }

  function availableTeams() {
    // teams that still have at least one unused player
    return state.pool.filter(t => t.players.some(p => !state.usedNames.has(normName(p.name)) && affordable(p)));
  }

  function spin(isRespin) {
    if (state.spinning) return;
    if (state.slots.every(s => s.player)) return;
    const pool = availableTeams();
    if (!pool.length) { toast(state.budget != null ? 'No club has a player you can afford!' : 'No clubs left!'); return; }
    let choices = pool;
    if (isRespin && state.current && pool.length > 1) choices = pool.filter(t => t !== state.current);
    const target = choices[Math.floor(Math.random() * choices.length)];
    state.spinning = true; state.selected = null; closeSheet();
    $('#spinBtn').disabled = true; updateHud();
    const idx = buildReel(target);
    requestAnimationFrame(() => requestAnimationFrame(() => centerOn(idx, true)));
    if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) { }
    setTimeout(() => {
      state.spinning = false; state.current = target;
      document.querySelectorAll('.reel-card')[idx].classList.add('win');
      updateHud();
      if (state.rules.autoPick) autoPick(); else openSheet();
    }, 2750);
  }

  // ---------- SQUAD SHEET ----------
  let filterMode = 'all';
  function openSheet() {
    const t = state.current; if (!t) return;
    $('#sheetShirt').innerHTML = Shirt.svg(t.kit, 58);
    $('#sheetTeam').textContent = t.name;
    $('#sheetSub').textContent = (t.season ? t.season + ' · ' : '') + (t.nick || t.league || '') + (t.nick || t.league ? ' · ' : '') + t.players.length + ' players';
    const fr = $('#filterRow'); fr.innerHTML = '';
    [['all', 'All'], ['fits', 'Fits my gaps'], ['GK', 'GK'], ['DEF', 'DEF'], ['MID', 'MID'], ['ATT', 'ATT']].forEach(([k, lab]) => {
      const b = el('button', 'chip small' + (filterMode === k ? ' on' : ''), lab);
      b.onclick = () => { filterMode = k; openSheet(); };
      fr.appendChild(b);
    });
    renderSquad();
    $('#squadSheet').classList.add('open'); $('#squadSheet').setAttribute('aria-hidden', 'false');
  }
  function closeSheet() { $('#squadSheet').classList.remove('open'); $('#squadSheet').setAttribute('aria-hidden', 'true'); }

  const GROUP = p => p.gk ? 'GK' : Ratings.LINE[p.pos] === 1 ? 'DEF' : Ratings.LINE[p.pos] === 2 ? 'MID' : 'ATT';
  function bestFit(p) {
    let best = null;
    state.slots.filter(s => !s.player).forEach(s => { const e = Ratings.effective(p, s.pos); const f = Ratings.fit(p.pos, s.pos); if (!best || e > best.e) best = { e, f, s }; });
    return best;
  }
  function renderSquad() {
    const t = state.current, list = $('#squadList'); list.innerHTML = '';
    const order = ['GK', 'DEF', 'MID', 'ATT'];
    let players = t.players.slice().sort((a, b) => order.indexOf(GROUP(a)) - order.indexOf(GROUP(b)) || b.ovr - a.ovr);
    if (order.includes(filterMode)) players = players.filter(p => GROUP(p) === filterMode);
    if (filterMode === 'fits') players = players.filter(p => { const b = bestFit(p); return b && (b.f.fit === 'exact' || b.f.fit === 'good'); });
    let lastG = null;
    players.forEach(p => {
      const g = GROUP(p);
      if (g !== lastG && filterMode === 'all') { list.appendChild(el('div', 'sq-group', { GK: 'Goalkeepers', DEF: 'Defenders', MID: 'Midfielders', ATT: 'Attackers' }[g])); lastG = g; }
      const used = state.usedNames.has(normName(p.name));
      const cant = !used && !affordable(p);
      const bf = bestFit(p);
      const row = el('div', 'sq-row' + (used || cant ? ' used' : ''));
      row.innerHTML = `<span class="pos-badge pos-${g}">${p.pos}</span>
        <span class="sq-name">${p.name}${used ? ' <em>· in your XI</em>' : ''}<small class="sq-val${cant ? ' cant' : ''}">${fmt(p.value)}${cant ? ' · too expensive' : ''}</small></span>
        <span class="sq-fit fit-${bf ? bf.f.fit : 'bad'}">${bf ? bf.s.pos + ' ' + bf.e : ''}</span>
        <span class="sq-ovr ${ovrClass(p.ovr)}">${p.ovr}</span>
        <button class="sq-info" aria-label="Player card">i</button>`;
      row.querySelector('.sq-info').onclick = e => { e.stopPropagation(); openCard(Object.assign({ kit: t.kit, season: t.season }, p)); };
      if (!used && !cant) row.onclick = () => selectPlayer(p);
      list.appendChild(row);
    });
    if (!players.length) list.appendChild(el('div', 'sq-empty', 'No players match this filter.'));
    if (state.budget != null) $('#sheetSub').textContent += ' · ' + fmt(Math.max(0, left())) + ' left';
  }

  $('#randomPickBtn') && ($('#randomPickBtn').onclick = () => autoPick());

  function selectPlayer(p) {
    const t = state.current;
    state.selected = Object.assign({ kit: t.kit, club: t.name, season: t.season }, p);
    closeSheet();
    const empties = state.slots.filter(s => !s.player);
    if (empties.length === 1) { placeSelected(empties[0]); return; }
    renderSlots();
    toast(`Tap a slot for ${shortName(p.name)}`);
    showPlaceBar();
  }
  function showPlaceBar() {
    let bar = $('#placeBar');
    if (!bar) { bar = el('div', 'place-bar'); bar.id = 'placeBar'; document.body.appendChild(bar); }
    const p = state.selected;
    const bf = bestFit(p);
    bar.innerHTML = `<span><b>${p.name}</b> · ${p.pos} ${p.ovr}</span><button class="chip small on" id="pbBest">Best slot (${bf.s.pos})</button><button class="chip small" id="pbBack">Back</button>`;
    bar.classList.add('show');
    $('#pbBest').onclick = () => placeSelected(bf.s);
    $('#pbBack').onclick = () => { state.selected = null; hidePlaceBar(); renderSlots(); openSheet(); };
  }
  function hidePlaceBar() { const b = $('#placeBar'); if (b) b.classList.remove('show'); }

  function placeSelected(slot) {
    const p = state.selected; if (!p || slot.player) return;
    slot.player = p; state.usedNames.add(normName(p.name)); if (state.budget != null) state.spent += p.value;
    if (state.rules.noRepeat) state.pool = state.pool.filter(t => t !== state.current);
    state.selected = null; state.current = null; hidePlaceBar();
    renderSlots(); updateHud();
    const f = Ratings.fit(p.pos, slot.pos);
    if (f.fit === 'bad' || f.fit === 'poor') toast(`${shortName(p.name)} is out of position (−${f.pen})`);
    if (state.slots.every(s => s.player)) setTimeout(finish, 650);
    else { $('#spinBtn').disabled = false; $('#spinBtn').textContent = 'SPIN AGAIN'; }
  }

  function autoPick() {
    const t = state.current; if (!t) return;
    const free = t.players.filter(p => !state.usedNames.has(normName(p.name)) && affordable(p));
    if (!free.length) { toast(state.budget != null ? 'Nobody here fits your budget — spin again' : 'Everyone from this club is already in your XI'); state.current = null; $('#spinBtn').disabled = false; return; }
    // prefer players who fit one of the open slots, then same-line players, then anyone
    const tiers = [['exact', 'good'], ['ok'], null];
    let options = free;
    for (const tier of tiers) {
      const o = tier ? free.filter(p => { const b = bestFit(p); return b && tier.includes(b.f.fit); }) : free;
      if (o.length) { options = o; break; }
    }
    const p = options[Math.floor(Math.random() * options.length)];
    state.selected = Object.assign({ kit: t.kit, club: t.name, season: t.season }, p);
    closeSheet();
    const bf = bestFit(state.selected);
    toast(`🎲 ${p.name} → ${bf.s.pos}`);
    placeSelected(bf.s);
  }

  // ---------- PLAYER CARD ----------
  function openCard(p, slotPos) {
    const keys = p.gk ? Ratings.GK_KEYS : Ratings.OUT_KEYS, names = p.gk ? Ratings.GK_NAMES : Ratings.OUT_NAMES;
    const eff = slotPos ? Ratings.effective(p, slotPos) : null;
    const bars = keys.map((k, i) => `<div class="attr"><span class="attr-k">${k}</span><span class="attr-n">${names[i]}</span><div class="attr-bar"><i class="${ovrClass(p.attrs[i])}" style="width:${p.attrs[i]}%"></i></div><b>${p.attrs[i]}</b></div>`).join('');
    $('#playerCard').innerHTML = `
      <button class="card-close" aria-label="Close">×</button>
      <div class="card-top ${ovrClass(p.ovr)}">
        <div class="card-ovr"><b>${p.ovr}</b><span>${p.pos}</span></div>
        <div class="card-shirt">${Shirt.svg(p.kit || { a: '#555' }, 110)}</div>
      </div>
      <div class="card-name">${p.name}</div>
      <div class="card-club">${p.club || p.team}${p.season ? ' · ' + p.season : ''}</div>
      <div class="card-val">Market value ${fmt(p.value)}${p.season ? ' (start of season)' : ''}</div>
      ${eff != null && eff !== p.ovr ? `<div class="card-eff">Playing ${slotPos}: <b>${eff}</b></div>` : ''}
      <div class="attrs">${bars}</div>${otherSpells(p)}`;
    $('#playerModal').classList.add('open');
    $('#playerCard .card-close').onclick = closeCard;
  }
  function otherSpells(p) {
    if (!p.season || !state.mode) return '';
    const me = p.club || p.team, list = [];
    SAT.modes[state.mode].teams.forEach(t => {
      if (t.name === me && t.season === p.season) return;
      const q = t.players.find(x => x.name === p.name);
      if (q) list.push(`<div class="spell"><span>${t.name} ${t.season}</span><span class="pos-mini">${q.pos}</span><b class="sq-ovr ${ovrClass(q.ovr)}">${q.ovr}</b></div>`);
    });
    if (!list.length) return '';
    return `<div class="spells"><div class="spells-h">${SAT.modes[state.mode].era ? 'Other spells this era' : 'Other spells'} — each rated for that club &amp; season</div>${list.join('')}</div>`;
  }
  function closeCard() { $('#playerModal').classList.remove('open'); }
  $('#playerModal').addEventListener('click', e => { if (e.target.id === 'playerModal') closeCard(); });

  // ---------- RESULT ----------
  function grade(o) { return o >= 89 ? 'S' : o >= 85 ? 'A' : o >= 81 ? 'B' : o >= 77 ? 'C' : o >= 73 ? 'D' : 'E'; }
  function finish() {
    const st = teamStats();
    const totalVal = state.slots.reduce((a, s) => a + s.player.value, 0);
    $('#rSpent').textContent = state.budget != null ? `Spent ${fmt(state.spent)} of ${fmt(state.budget)}` : `Squad value ${fmt(totalVal)}`;
    $('#rOvr').textContent = st.ovr; $('#rChem').textContent = st.chem; $('#rGrade').textContent = grade(st.ovr);
    const wrap = $('#resultSlots'); wrap.innerHTML = '';
    state.slots.forEach(s => {
      const p = s.player, eff = Ratings.effective(p, s.pos);
      const d = el('button', 'slot filled fit-' + Ratings.fit(p.pos, s.pos).fit);
      d.style.left = s.x + '%'; d.style.top = s.y + '%';
      d.innerHTML = `<div class="slot-shirt">${Shirt.svg(p.kit, 36)}<b class="slot-ovr ${ovrClass(eff)}">${eff}</b></div><div class="slot-name">${shortName(p.name)}</div>`;
      d.onclick = () => openCard(p, s.pos);
      wrap.appendChild(d);
    });
    store.history.unshift({
      id: Date.now(), mode: state.mode, formation: state.activeFormation, random: state.formation === 'Random',
      budget: state.budget, spent: state.budget != null ? Math.round(state.spent * 100) / 100 : null,
      value: Math.round(totalVal * 100) / 100, ovr: st.ovr, chem: st.chem, grade: grade(st.ovr), date: new Date().toISOString(),
      xi: state.slots.map(s => ({ slot: s.pos, x: s.x, y: s.y, pos: s.player.pos, name: s.player.name, club: s.player.club, season: s.player.season || null,
        ovr: s.player.ovr, eff: Ratings.effective(s.player, s.pos), value: s.player.value, kit: s.player.kit }))
    });
    if (store.history.length > 400) store.history.length = 400;
    save();
    const key = 'best-' + state.mode + (state.budget != null ? '-b' + state.budget : '');
    const prev = store[key];
    let msg;
    if (!prev || st.ovr > prev.ovr) { store[key] = { ovr: st.ovr, chem: st.chem, date: new Date().toISOString().slice(0, 10) }; save(); msg = prev ? `🏆 New best in ${SAT.modes[state.mode].title}! (was ${prev.ovr})` : `First XI in ${SAT.modes[state.mode].title} saved as your best.`; }
    else msg = `Your best in ${SAT.modes[state.mode].title}: ${prev.ovr} OVR (${prev.date})`;
    $('#bestBox').textContent = msg;
    show('result');
  }
  function copyXI() {
    const st = teamStats();
    const lines = state.slots.map(s => `${s.pos.padEnd(3)} ${s.player.name} (${s.player.club}${s.player.season ? ' ' + s.player.season : ''}) ${Ratings.effective(s.player, s.pos)} · ${fmt(s.player.value)}`);
    const txt = `Spin-a-Team · ${SAT.modes[state.mode].title} · ${state.activeFormation}${state.budget != null ? ' · Budget ' + fmt(state.budget) + ' (spent ' + fmt(state.spent) + ')' : ''}\nOVR ${st.ovr} · CHEM ${st.chem} · Grade ${grade(st.ovr)}\n` + lines.join('\n');
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Copied!'), () => { prompt('Copy your XI', txt); });
  }

  // ---------- HISTORY ----------
  let histMode = 'all', openId = null;
  function showTab(t) {
    document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
    if (t === 'history') { renderHistory(); show('history'); } else { buildHome(); show('home'); }
  }
  function renderHistory() {
    const h = store.history || [];
    const fr = $('#histFilters'); fr.innerHTML = '';
    const counts = {}; h.forEach(d => counts[d.mode] = (counts[d.mode] || 0) + 1);
    [['all', 'All', h.length]].concat(SAT.order.map(k => [k, SAT.modes[k].title.replace(' 26/27', ''), counts[k] || 0])).forEach(([k, lab, n]) => {
      const b = el('button', 'chip small' + (histMode === k ? ' on' : ''), `${lab} <span class="cnt">${n}</span>`);
      b.onclick = () => { histMode = k; renderHistory(); };
      fr.appendChild(b);
    });
    const list = $('#histList'); list.innerHTML = '';
    const items = h.filter(d => histMode === 'all' || d.mode === histMode);
    // summary
    const sum = $('#histSummary');
    if (items.length) {
      const best = items.reduce((a, d) => d.ovr > a.ovr ? d : a, items[0]);
      const avg = Math.round(items.reduce((a, d) => a + d.ovr, 0) / items.length * 10) / 10;
      sum.innerHTML = `<div><b>${items.length}</b><span>Drafts</span></div><div><b>${best.ovr}</b><span>Best OVR</span></div><div><b>${avg}</b><span>Avg OVR</span></div>`;
    } else sum.innerHTML = '';
    if (!items.length) { list.appendChild(el('div', 'sq-empty', 'No drafts yet in this mode. Finish a draft and it will appear here.')); return; }
    let lastMode = null;
    items.forEach(d => {
      const m = SAT.modes[d.mode];
      if (histMode === 'all' && d.mode !== lastMode) { list.appendChild(el('div', 'sq-group', m ? m.title : d.mode)); lastMode = d.mode; }
      const dt = new Date(d.date);
      const card = el('div', 'hist-card' + (openId === d.id ? ' open' : ''));
      const shirts = d.xi.slice().sort((a, b) => b.eff - a.eff).slice(0, 4).map(p => Shirt.svg(p.kit, 26)).join('');
      card.innerHTML = `<div class="hc-head">
          <div class="hc-grade g-${d.grade}">${d.grade}</div>
          <div class="hc-main"><div class="hc-title">${d.ovr} OVR · ${d.chem} CHEM</div>
            <div class="hc-sub">${d.formation}${d.random ? ' 🎲' : ''} · ${d.budget != null ? 'Budget ' + fmt(d.budget) + ' (spent ' + fmt(d.spent) + ')' : 'Value ' + fmt(d.value)} · ${dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} ${dt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div></div>
          <div class="hc-shirts">${shirts}</div>
        </div>`;
      if (openId === d.id) {
        const pitch = el('div', 'pitch small hist-pitch');
        pitch.innerHTML = '<div class="pitch-lines"><div class="pl-half"></div><div class="pl-circle"></div><div class="pl-box top"></div><div class="pl-box bottom"></div></div>';
        d.xi.forEach(p => {
          const sl = el('div', 'slot filled fit-' + Ratings.fit(p.pos, p.slot).fit);
          sl.style.left = p.x + '%'; sl.style.top = p.y + '%';
          sl.innerHTML = `<div class="slot-shirt">${Shirt.svg(p.kit, 32)}<b class="slot-ovr ${ovrClass(p.eff)}">${p.eff}</b></div><div class="slot-name">${shortName(p.name)}</div>`;
          pitch.appendChild(sl);
        });
        const rows = d.xi.map(p => `<div class="hl-row"><span class="pos-badge pos-${p.pos === 'GK' ? 'GK' : Ratings.LINE[p.pos] === 1 ? 'DEF' : Ratings.LINE[p.pos] === 2 ? 'MID' : 'ATT'}">${p.slot}</span><span class="hl-name">${p.name}<small>${p.club}${p.season ? ' ' + p.season : ''} · ${fmt(p.value)}</small></span><b class="sq-ovr ${ovrClass(p.eff)}">${p.eff}</b></div>`).join('');
        const body = el('div', 'hc-body');
        body.appendChild(pitch);
        body.appendChild(el('div', 'hl-list', rows));
        const del = el('button', 'ghost-btn small hc-del', 'Delete this draft');
        del.onclick = e => { e.stopPropagation(); if (confirm('Delete this draft from your history?')) { store.history = store.history.filter(x => x.id !== d.id); save(); renderHistory(); } };
        body.appendChild(del);
        card.appendChild(body);
      }
      card.querySelector('.hc-head').onclick = () => { openId = openId === d.id ? null : d.id; renderHistory(); };
      list.appendChild(card);
    });
  }

  // ---------- wiring ----------
  document.querySelectorAll('.tabbar button').forEach(b => b.onclick = () => showTab(b.dataset.tab));
  $('#clearHist').onclick = () => {
    const lab = histMode === 'all' ? 'ALL modes' : SAT.modes[histMode].title;
    if (confirm('Clear draft history for ' + lab + '?')) { store.history = histMode === 'all' ? [] : store.history.filter(d => d.mode !== histMode); save(); renderHistory(); }
  };
  $('#startBtn').onclick = startDraft;
  $('#spinBtn').onclick = () => spin(false);
  $('#respinBtn').onclick = () => { if (state.respins > 0 && state.current && !state.spinning) { state.respins--; spin(true); } };
  $('#backBtn').onclick = () => { if (confirm('Leave this draft?')) { closeSheet(); hidePlaceBar(); show('home'); } };
  $('#resetBtn').onclick = () => { if (confirm('Restart this draft?')) { closeSheet(); hidePlaceBar(); startDraft(); } };
  $('#againBtn').onclick = startDraft;
  $('#resultBack').onclick = () => showTab('home');
  $('#viewHistBtn').onclick = () => { histMode = state.mode; openId = store.history[0] && store.history[0].id; showTab('history'); };
  $('#copyBtn').onclick = copyXI;
  $('#reel').addEventListener('click', () => { if (state.current && !state.spinning) openSheet(); });
  $('#squadSheet').addEventListener('click', e => { if (e.target.id === 'squadSheet') closeSheet(); });

  buildHome();
  window.__SAT_STATE = state;
})();
