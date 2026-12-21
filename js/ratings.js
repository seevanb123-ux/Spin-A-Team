/* Spin-a-Team — ratings engine.
   Player entry format:  "POS Name OVR [tags | a,b,c,d,e,f]"
   Outfield attributes: PAC SHO PAS DRI DEF PHY
   Goalkeeper attributes: DIV HAN KIC REF SPD POS
   Current-season players carry a hand-set OVR plus optional style tags; attributes are then
   built from a position profile. Classic players carry hand-set attributes for that season. */
(function () {
  const POS = ['GK', 'CB', 'RB', 'LB', 'RWB', 'LWB', 'DM', 'CM', 'AM', 'RM', 'LM', 'RW', 'LW', 'ST', 'CF'];
  const OUT_KEYS = ['PAC', 'SHO', 'PAS', 'DRI', 'DEF', 'PHY'];
  const OUT_NAMES = ['Pace', 'Shooting', 'Passing', 'Dribbling', 'Defending', 'Physical'];
  const GK_KEYS = ['DIV', 'HAN', 'KIC', 'REF', 'SPD', 'POS'];
  const GK_NAMES = ['Diving', 'Handling', 'Kicking', 'Reflexes', 'Speed', 'Positioning'];

  // attribute offsets relative to overall, per position
  const PROFILE = {
    ST: [1, 4, -9, 0, -50, 0], CF: [-2, 2, -2, 3, -50, -5],
    RW: [5, -3, -4, 3, -52, -13], LW: [5, -3, -4, 3, -52, -13],
    RM: [3, -6, -2, 0, -36, -7], LM: [3, -6, -2, 0, -36, -7],
    AM: [-4, -2, 2, 3, -46, -15], CM: [-8, -8, 2, 0, -12, -3], DM: [-13, -19, -2, -7, 0, 2],
    RB: [2, -32, -7, -6, -2, -5], LB: [2, -32, -7, -6, -2, -5],
    RWB: [4, -28, -5, -3, -6, -6], LWB: [4, -28, -5, -3, -6, -6],
    CB: [-13, -44, -15, -21, 2, 3],
    GK: [1, -1, -11, 2, -38, 0]
  };
  const TAGS = { // outfield
    f: [7, 0, 0, 1, 0, 0], s: [-7, 0, 0, -1, 0, 1], k: [0, 6, 0, 0, 0, 0], p: [0, 0, 6, 1, 0, 0],
    d: [1, 0, 0, 6, 0, -1], h: [0, 0, 0, -1, 1, 7], w: [1, 0, 0, 1, 0, -6], x: [0, 0, 0, 0, 6, 1],
    a: [3, 2, 3, 3, -1, 0], b: [0, 3, 3, 0, 0, 0]
  };
  const GKTAGS = { r: [2, 0, 0, 5, 0, 0], e: [0, 0, 6, 0, 4, 0], c: [0, 5, 0, 0, 0, 3], m: [0, 0, -5, 0, -4, 0] };

  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function noise(name, i) { const h = hash(name + '#' + i); return (h % 7) - 3; }
  const clamp = v => Math.max(15, Math.min(99, Math.round(v)));

  function buildAttrs(pos, ovr, name, tags) {
    const prof = PROFILE[pos] || PROFILE.CM;
    const isGK = pos === 'GK';
    const t = isGK ? GKTAGS : TAGS;
    const out = prof.map((o, i) => {
      let v = ovr + o + noise(name, i);
      for (const ch of (tags || '')) if (t[ch]) v += t[ch][i];
      return clamp(v);
    });
    return out;
  }

  const RE = /^(GK|CB|RB|LB|RWB|LWB|DM|CM|AM|RM|LM|RW|LW|ST|CF)\s+(.+?)\s+(\d{2})(?:\s+([a-z]+|[\d,]+))?$/;

  function parsePlayer(entry, teamName) {
    const s = entry.trim();
    if (!s) return null;
    const m = s.match(RE);
    if (!m) { console.warn('Bad player entry', teamName, s); return null; }
    const [, pos, name, ovrS, extra] = m;
    const ovr = +ovrS;
    let attrs, tags = '';
    if (extra && /\d/.test(extra)) attrs = extra.split(',').map(Number);
    else { tags = extra || ''; attrs = buildAttrs(pos, ovr, name, tags); }
    return { pos, name, ovr, attrs, gk: pos === 'GK', team: teamName };
  }

  function parseSquad(str, teamName) {
    return str.split(/[;\n]/).map(e => parsePlayer(e, teamName)).filter(Boolean);
  }

  // ---- position fit ----
  const LINE = { GK: 0, CB: 1, RB: 1, LB: 1, RWB: 1, LWB: 1, DM: 2, CM: 2, AM: 2, RM: 2, LM: 2, RW: 3, LW: 3, ST: 3, CF: 3 };
  const COMPAT = {
    GK: ['GK'], CB: ['CB'], RB: ['RB', 'RWB'], LB: ['LB', 'LWB'], RWB: ['RWB', 'RB', 'RM'], LWB: ['LWB', 'LB', 'LM'],
    DM: ['DM', 'CM'], CM: ['CM', 'DM', 'AM'], AM: ['AM', 'CM', 'CF'], RM: ['RM', 'RW', 'RWB'], LM: ['LM', 'LW', 'LWB'],
    RW: ['RW', 'RM', 'LW'], LW: ['LW', 'LM', 'RW'], ST: ['ST', 'CF'], CF: ['CF', 'ST', 'AM']
  };
  // returns {pen, chem, fit:'exact'|'good'|'ok'|'poor'|'bad'}
  function fit(playerPos, slotPos) {
    if (playerPos === slotPos) return { pen: 0, chem: 3, fit: 'exact' };
    if ((COMPAT[slotPos] || []).includes(playerPos)) return { pen: 1, chem: 2, fit: 'good' };
    if (playerPos === 'GK' || slotPos === 'GK') return { pen: 45, chem: 0, fit: 'bad' };
    const d = Math.abs(LINE[playerPos] - LINE[slotPos]);
    if (d === 0) return { pen: 4, chem: 1, fit: 'ok' };
    if (d === 1) return { pen: 9, chem: 0, fit: 'poor' };
    return { pen: 16, chem: 0, fit: 'bad' };
  }
  function effective(player, slotPos) { const f = fit(player.pos, slotPos); return Math.max(20, player.ovr - f.pen); }

  window.Ratings = { POS, OUT_KEYS, OUT_NAMES, GK_KEYS, GK_NAMES, parseSquad, parsePlayer, fit, effective, LINE };

  // ---- data registry ----
  window.SAT = window.SAT || { modes: {}, order: [] };
  SAT.team = function (name, kit, squad, extra) {
    return Object.assign({ name, kit, players: parseSquad(squad, name) }, extra || {});
  };
  SAT.addMode = function (key, mode) { SAT.modes[key] = mode; if (!SAT.order.includes(key)) SAT.order.push(key); };
})();
