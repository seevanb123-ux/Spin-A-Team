/* Spin-a-Team — SVG football shirt renderer (no badges, no sponsors).
   kit = { p: pattern, a: main colour, b: second colour, s: sleeve colour ('pat' = same pattern as body),
           c: collar colour, cu: cuff colour, n: number of stripes/hoops, v: true for V-neck, t: third colour }
   patterns: plain, stripes, pinstripe, hoops, thinhoops, halves, sash, band, hband, diag, quarters,
             gradient, checker, bars (varying-width stripes), tonal */
(function () {
  let uid = 0;
  const TORSO = 'M30,12 L40,8 Q50,15 60,8 L70,12 L74,21 L74,93 L26,93 L26,21 Z';
  const SLEEVE_L = 'M30,12 L26,21 L26,38 L16,43 L7,27 Z';
  const SLEEVE_R = 'M70,12 L74,21 L74,38 L84,43 L93,27 Z';
  const CUFF_L = 'M7,27 L16,43 L19.5,41.2 L10.6,25.3 Z';
  const CUFF_R = 'M93,27 L84,43 L80.5,41.2 L89.4,25.3 Z';
  const OUTLINE = 'M30,12 L40,8 Q50,15 60,8 L70,12 L93,27 L84,43 L74,38 L74,93 L26,93 L26,38 L16,43 L7,27 Z';

  function shade(hex, amt) {
    let h = (hex || '#888').replace('#', '');
    if (h.length === 3) h = h.split('').map(x => x + x).join('');
    const n = parseInt(h, 16);
    let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function pattern(k, x0, x1) {
    const a = k.a, b = k.b || '#ffffff', t = k.t || b;
    const W = x1 - x0;
    let out = '';
    switch (k.p) {
      case 'stripes': {
        const n = k.n || 7, w = 100 / n; // full width 0..100 so sleeves can share
        for (let i = 0; i < n; i++) if (i % 2 === 1) out += `<rect x="${(i * w).toFixed(2)}" y="0" width="${w.toFixed(2)}" height="100" fill="${b}"/>`;
        if (k.t) for (let i = 0; i < n; i++) if (i % 4 === 3) out += `<rect x="${(i * w).toFixed(2)}" y="0" width="${w.toFixed(2)}" height="100" fill="${t}"/>`;
        break;
      }
      case 'bars': { // varying-width stripes (e.g. Newcastle 26/27)
        const widths = [5, 7, 4, 8, 6, 9, 5, 7, 6, 8, 4, 7, 6, 8, 5];
        let x = 0, i = 0;
        while (x < 100) { const w = widths[i % widths.length]; if (i % 2) out += `<rect x="${x}" y="0" width="${w}" height="100" fill="${b}"/>`; x += w; i++; }
        break;
      }
      case 'pinstripe': {
        for (let x = 3; x < 100; x += 4.2) out += `<rect x="${x.toFixed(1)}" y="0" width="0.7" height="100" fill="${b}" opacity="0.85"/>`;
        break;
      }
      case 'tonal': {
        for (let x = 2; x < 100; x += 6) out += `<rect x="${x}" y="0" width="3" height="100" fill="${shade(a, -18)}"/>`;
        break;
      }
      case 'hoops': {
        const n = k.n || 7, h = 85 / n;
        for (let i = 0; i < n; i++) if (i % 2 === 1) out += `<rect x="0" y="${(8 + i * h).toFixed(2)}" width="100" height="${h.toFixed(2)}" fill="${b}"/>`;
        break;
      }
      case 'thinhoops': {
        for (let y = 20; y < 93; y += 7) out += `<rect x="0" y="${y}" width="100" height="1.4" fill="${b}"/><rect x="0" y="${y + 2.2}" width="100" height="0.9" fill="${t}"/>`;
        break;
      }
      case 'halves':
        out += `<rect x="50" y="0" width="50" height="100" fill="${b}"/>`; break;
      case 'quarters':
        out += `<rect x="50" y="0" width="50" height="50" fill="${b}"/><rect x="0" y="50" width="50" height="50" fill="${b}"/>`; break;
      case 'sash':
        out += `<polygon points="28,8 42,8 78,96 64,96" fill="${b}"/>`;
        if (k.t) out += `<polygon points="31,8 34,8 70,96 67,96" fill="${t}"/><polygon points="36,8 39,8 75,96 72,96" fill="${t}"/>`;
        break;
      case 'band':
        out += `<rect x="41" y="0" width="18" height="100" fill="${b}"/>`;
        if (k.t) out += `<rect x="38" y="0" width="3" height="100" fill="${t}"/><rect x="59" y="0" width="3" height="100" fill="${t}"/>`;
        break;
      case 'cross':
        out += `<rect x="43" y="0" width="14" height="100" fill="${b}"/><rect x="0" y="34" width="100" height="12" fill="${b}"/>`; break;
      case 'hband':
        out += `<rect x="0" y="34" width="100" height="14" fill="${b}"/>`; break;
      case 'diag':
        out += `<polygon points="100,0 100,100 0,100" fill="${b}"/>`; break;
      case 'gradient':
        break; // handled by fill
      case 'checker': {
        const s = 8;
        for (let y = 0; y < 100; y += s) for (let x = 0; x < 100; x += s)
          if (((x + y) / s) % 2 === 1) out += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${b}"/>`;
        break;
      }
    }
    return out;
  }

  function svg(kit, size) {
    const k = Object.assign({ p: 'plain', a: '#cccccc' }, kit || {});
    const id = 'sh' + (++uid);
    const sleeve = k.s || k.a;
    const sleevePat = sleeve === 'pat';
    const collar = k.c || shade(k.a, -40);
    const cuff = k.cu || collar;
    const grad = k.p === 'gradient'
      ? `<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k.a}"/><stop offset="1" stop-color="${k.b || '#ffffff'}"/></linearGradient>` : '';
    const baseFill = k.p === 'gradient' ? `url(#${id}g)` : k.a;
    const pat = pattern(k);
    const neck = k.v
      ? `<path d="M40,8 L50,22 L60,8 L57,7.2 L50,17 L43,7.2 Z" fill="${collar}"/>`
      : `<path d="M40,8 Q50,15 60,8 L57.5,6.6 Q50,11.6 42.5,6.6 Z" fill="${collar}"/>`;
    const sleeves = sleevePat
      ? `<g clip-path="url(#${id}s)"><rect x="0" y="0" width="100" height="100" fill="${baseFill}"/>${pat}</g>`
      : `<path d="${SLEEVE_L}" fill="${sleeve}"/><path d="${SLEEVE_R}" fill="${sleeve}"/>`;
    return `<svg viewBox="0 0 100 100" width="${size || 64}" height="${size || 64}" xmlns="http://www.w3.org/2000/svg" class="shirt-svg">
<defs>${grad}<clipPath id="${id}t"><path d="${TORSO}"/></clipPath><clipPath id="${id}s"><path d="${SLEEVE_L}"/><path d="${SLEEVE_R}"/></clipPath>
<linearGradient id="${id}sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.18"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.06"/><stop offset="1" stop-color="#000" stop-opacity="0.2"/></linearGradient></defs>
${sleeves}
<g clip-path="url(#${id}t)"><rect x="0" y="0" width="100" height="100" fill="${baseFill}"/>${pat}</g>
<path d="${CUFF_L}" fill="${cuff}"/><path d="${CUFF_R}" fill="${cuff}"/>
${neck}
<path d="${OUTLINE}" fill="url(#${id}sh)"/>
<path d="${OUTLINE}" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M26,21 L26,38 M74,21 L74,38" stroke="rgba(0,0,0,0.25)" stroke-width="0.6"/>
</svg>`;
  }

  window.Shirt = { svg, shade };
})();
