// The picture, the logo and the pattern of each theme. Everything is drawn here, nothing is copied from a photo.
const range = n => [...Array(n).keys()];
const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) };
const rect = (f, x, y, w, h, o = '') => `<rect fill="${f}" x="${x}" y="${y}" width="${w}" height="${h}" ${o}/>`;
const poly = (f, pts, o = '') => `<path fill="${f}" d="M${pts.map(p => p.map(v => +v.toFixed(1)).join(' ')).join('L')}Z" ${o}/>`;
const scene = (body, o = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" ${o}>${body}</svg>`;
// A sugar palm, the tree of every Cambodian rice field.
const palm = (x, y, h, c, c2 = c) => `<path stroke="${c}" stroke-width="${h * .045}" fill="none" d="M${x} ${y}q${-h * .03} ${-h / 2} ${h * .01} ${-h}"/>${range(13).map(i => { const a = i / 13 * 6.283, r = h * .2, X = x + h * .01, Y = y - h; return poly(i % 2 ? c : c2, range(7).map(k => { const b = a + (k - 3) * .15, q = r * (k % 2 ? 1.1 : .9); return [X + Math.cos(b) * q, Y + Math.sin(b) * q * .92] }).concat([[X, Y]])) }).join('')}`;
let uid = 0;
export const ART = {};

// --- Sbek: leather in front of a lit screen ---
{
  const ringOf = (k, r, f) => range(k).map(i => { const a = i / k * Math.PI * 2; return f(200 + Math.cos(a) * r, 200 + Math.sin(a) * r, a * 180 / Math.PI, i) }).join('');
  const SIGN = '<g stroke="#000" stroke-width="12" stroke-linecap="round" fill="none"><path d="M140 252q60-190 120 0"/><path d="M146 166h108"/></g><circle cx="200" cy="162" r="13"/>';
  const leather = (x, y, s, c, o = '') => {
    const id = 'lt' + uid++;
    return `<g transform="translate(${x} ${y}) scale(${s})" ${o}><defs><mask id="${id}"><rect x="-20" y="-20" width="440" height="560" fill="#fff"/><g fill="#000">${ringOf(12, 118, (x, y, a) => `<path transform="translate(${x} ${y}) rotate(${a + 90})" d="M0-25C17-9 15 15 0 24-15 15-17-9 0-25z"/>`)}${ringOf(24, 86, (x, y) => `<circle cx="${x}" cy="${y}" r="3.4"/>`)}${ringOf(48, 153, (x, y, a, i) => i % 2 ? `<circle cx="${x}" cy="${y}" r="3"/>` : `<path transform="translate(${x} ${y}) rotate(${a + 90})" d="M0-8 5 0 0 8-5 0z"/>`)}${ringOf(24, 174, (x, y, a) => `<path transform="translate(${x} ${y}) rotate(${a + 90})" d="M0-15C7-4 6 4 0 9-6 4-7-4 0-15z"/>`)}${SIGN}</g></mask></defs>
    <path fill="${c}" d="M118 330h9l-8 330h-9zM273 330h9l8 330h-9z"/><g mask="url(#${id})" fill="${c}">${ringOf(24, 176, (x, y, a) => `<path transform="translate(${x} ${y}) rotate(${a + 90})" d="M-25 12C-24-10-10-16 1-27c5 12 22 18 23 39z"/>`)}<circle cx="200" cy="200" r="178"/></g></g>`;
  };
  ART.sbek = dark => {
    const g = 'sg' + uid++, c = dark ? '#140502' : '#2a0c04';
    return scene(`<defs><radialGradient id="${g}" gradientUnits="userSpaceOnUse" cx="860" cy="290" r="${dark ? 620 : 980}">${dark ? '<stop stop-color="#ffe6a0"/><stop offset=".22" stop-color="#ffb445"/><stop offset=".5" stop-color="#e2611a"/><stop offset=".8" stop-color="#6b1f0a"/><stop offset="1" stop-color="#1d0804"/>' : '<stop stop-color="#fff3c4"/><stop offset=".25" stop-color="#ffd27a"/><stop offset=".6" stop-color="#ffb04a"/><stop offset="1" stop-color="#fb8f35"/>'}</radialGradient></defs>${rect(`url(#${g})`, 0, 0, 1200, 600)}
      ${palm(566, 600, 170, c)}${palm(606, 600, 110, c)}${leather(640, 60, 1.08, c)}${leather(1060, 250, .6, c, 'opacity=".9"')}${rect(c, 0, 572, 1200, 30)}`);
  };
  // The same light with the leather moved to the edges: for pages that are read.
  ART.sbekCalm = dark => {
    const g = 'sc' + uid++, c = dark ? '#140502' : '#c25a17';
    return scene(`<defs><radialGradient id="${g}" gradientUnits="userSpaceOnUse" cx="600" cy="250" r="760">${dark ? '<stop stop-color="#a8410f"/><stop offset=".4" stop-color="#86300c"/><stop offset=".75" stop-color="#561a07"/><stop offset="1" stop-color="#2a0b04"/>' : '<stop stop-color="#ffe3a0"/><stop offset=".5" stop-color="#ffc062"/><stop offset="1" stop-color="#fb973c"/>'}</radialGradient><radialGradient id="${g}l"><stop stop-color="#ffc65c"/><stop offset=".45" stop-color="#f5851f" stop-opacity=".85"/><stop offset="1" stop-color="#f5851f" stop-opacity="0"/></radialGradient></defs>${rect(`url(#${g})`, 0, 0, 1200, 600)}${dark ? `<circle cx="1160" cy="120" r="270" fill="url(#${g}l)"/><circle cx="40" cy="520" r="250" fill="url(#${g}l)"/>` : ''}${leather(-130, 330, .95, c, dark ? '' : 'opacity=".55"')}${leather(985, -110, 1.05, c, dark ? '' : 'opacity=".55"')}`);
  };
}

// --- Villa: a yellow wall, green shutters, white plaster, a Khmer gable and bougainvillea ---
{
  const arch = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z`;
  const shutter = (x, y, w, h, g, g2) => rect(g, x, y, w, h) + range(Math.floor((h - 14) / 11)).map(i => rect(g2, x + 6, y + 9 + i * 11, w - 12, 5)).join('');
  const tile = (x, y, s, a, b, c) => rect(a, x, y, s, s) + `<path fill="${b}" d="M${x + s / 2} ${y}q0 ${s / 2} ${s / 2} ${s / 2}q${-s / 2} 0 ${-s / 2} ${s / 2}q0 ${-s / 2} ${-s / 2} ${-s / 2}q${s / 2} 0 ${s / 2} ${-s / 2}z"/><circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * .11}" fill="${c}"/>`;
  ART.villa = dark => {
    const C = dark ? { wall: '#c98b16', low: '#b27a10', trim: '#f4e6c0', sh: '#123f33', sh2: '#1d5a49', in: '#ffd978', shade: '#00000038', t: '#e9d9ac', t2: '#123f33', roof: '#7d3320', leaf: '#0f3b2c', fl: ['#c22f74', '#e0569a'] } : { wall: '#f7bd35', low: '#eca91c', trim: '#fffdf4', sh: '#1f6b54', sh2: '#3b8a71', in: '#123f33', shade: '#a86a0038', t: '#fffdf4', t2: '#1f6b54', roof: '#c2512f', leaf: '#2e7a4f', fl: ['#d8337f', '#f06ba8'] };
    const win = x => `<path fill="${C.shade}" d="${arch(x - 2, 168, 124, 286)}"/><path fill="${C.trim}" d="${arch(x - 12, 148, 124, 290)}"/><path fill="${C.in}" d="${arch(x, 160, 100, 278)}"/>${range(3).map(i => `<path stroke="${C.trim}" stroke-width="5" d="M${x + 50} ${210}L${x + 50 + Math.cos(Math.PI * (1.25 + i * .25)) * 50} ${210 + Math.sin(Math.PI * (1.25 + i * .25)) * 50}"/>`).join('')}${rect(C.trim, x, 208, 100, 6)}${rect(C.trim, x + 47, 210, 6, 228)}${shutter(x - 56, 212, 44, 226, C.sh, C.sh2)}${shutter(x + 112, 212, 44, 226, C.sh, C.sh2)}`;
    const mid = 838, flower = (x, y, r, k) => range(3).map(i => `<ellipse cx="${x + Math.cos(i * 2.09 + k) * r * .6}" cy="${y + Math.sin(i * 2.09 + k) * r * .6}" rx="${r * .75}" ry="${r * .5}" transform="rotate(${(i * 120 + k * 57) % 360} ${x + Math.cos(i * 2.09 + k) * r * .6} ${y + Math.sin(i * 2.09 + k) * r * .6})" fill="${C.fl[(k * 7 | 0) % 2]}"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * .16}" fill="${C.trim}"/>`;
    return scene(`${rect(C.wall, 0, 0, 1200, 600)}${rect(C.low, 0, 446, 1200, 154)}${rect(C.trim, 0, 40, 1200, 16)}${rect(C.trim, 0, 64, 1200, 7)}${range(61).map(i => rect(C.trim, i * 20, 56, 9, 9)).join('')}${rect(C.roof, 0, 0, 1200, 40)}${range(41).map(i => `<path fill="#0002" d="M${i * 30} 0h3v40h-3z"/>`).join('')}
      ${[630, 838, 1046].map(x => win(x - 50)).join('')}
      <path fill="${C.trim}" d="M${mid - 108} 142L${mid} 44l108 98z"/><path fill="${C.wall}" d="M${mid - 72} 130L${mid} 66l72 64z"/><g fill="none" stroke="${C.trim}" stroke-width="5" stroke-linecap="round"><path d="M${mid} 126V92M${mid} 112c-12 0-20-7-20-15s11-9 12-1M${mid} 112c12 0 20-7 20-15s-11-9-12-1M${mid - 24} 126c-10 0-17-4-20-10M${mid + 24} 126c10 0 17-4 20-10"/></g>${range(7).map(i => [-1, 1].map(s => `<path fill="${C.trim}" d="M${mid + s * (100 - i * 14)} ${137 - i * 12.8}q${s * 2} -16 ${s * 14} -20q${-s * 2} 12 ${s * 2} 22z"/>`).join('')).join('')}<path fill="${C.trim}" d="M${mid - 5} 50c-3-18 3-26 12-34-2 12 4 18-1 34zM${mid - 106} 146c-16 0-24-7-27-20 9 8 18 8 30 8zM${mid + 106} 146c16 0 24-7 27-20-9 8-18 8-30 8z"/>
      ${rect(C.trim, 520, 438, 680, 14)}${range(29).map(i => `<path fill="${C.trim}" d="M${526 + i * 24} 452h12c0 12-6 14-6 22s8 10 8 22-4 14-4 22h-8c0-8-4-10-4-22s8-14 8-22-6-10-6-22z"/>`).join('')}${rect(C.trim, 520, 516, 680, 12)}
      ${range(18).map(i => tile(i * 68, 532, 68, C.t, C.t2, C.fl[0])).join('')}
      <path stroke="${C.leaf}" stroke-width="7" fill="none" d="M1200 60c-50 20-70 70-60 130M1200 110c-30 40-34 90-10 150"/>${range(64).map(i => { const t = i / 64, x = 1204 - rnd(i) * 120 * (1 - t * .45), y = 30 + t * 270 + rnd(i + 90) * 30; return `<ellipse cx="${x}" cy="${y}" rx="13" ry="7" transform="rotate(${rnd(i + 40) * 180} ${x} ${y})" fill="${C.leaf}"/>` }).join('')}${range(46).map(i => { const t = i / 46, x = 1206 - rnd(i + 7) * 126 * (1 - t * .45), y = 36 + t * 260 + rnd(i + 70) * 30; return flower(x, y, 11 + rnd(i + 3) * 6, rnd(i + 11) * 6) }).join('')}`);
  };
}

// --- Angkor: the towers at dawn, and the pond in front of them ---
{
  // A tower shaped like a lotus bud, one ring of stone on the other.
  const tower = (x, y, w, h, c) => { const n = 9, L = [], R = []; for (let i = 0; i < n; i++) { const a = w / 2 * Math.sqrt(1 - (i / n) ** 1.9), y0 = y - h * .9 * i / n, y1 = y - h * .9 * (i + .74) / n; L.push([x - a, y0], [x - a, y1], [x - a * .88, y1]); R.unshift([x + a * .88, y1], [x + a, y1], [x + a, y0]) } return poly(c, [...L, [x - w * .05, y - h * .93], [x, y - h * 1.03], [x + w * .05, y - h * .93], ...R]) };
  const lotus = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-62, a], [62, a], [-34, b], [34, b], [-14, a], [14, a], [0, b]].map(([r, c]) => `<path fill="${c}" transform="rotate(${r})" d="M0 0C-15-16-13-40 0-56 13-40 15-16 0 0z"/>`).join('')}</g>`;
  const pad = (x, y, r, c) => `<path fill="${c}" d="M${x} ${y}L${x + r} ${y - r * .1}A${r} ${r * .26} 0 1 1 ${x + r * .8} ${y - r * .17}z"/>`;
  ART.angkor = dark => {
    const C = dark ? { s: ['#0b1a20', '#15303a', '#2b4f55', '#5b6f63'], t: '#07110f', t2: '#0f1f1b', sun: '#f4ecc9', w: '#0d2126', fl: ['#d9568c', '#f48db4'], pad: '#1d4a37', lit: '#ffcf70' } : { s: ['#ffe9cf', '#ffd3b0', '#ffb6a0', '#f78fa0'], t: '#38463b', t2: '#55665a', sun: '#fff6dc', w: '#e98f9d', fl: ['#d9417e', '#f57fab'], pad: '#3f7a53', lit: '#ffdf9e' }, g = 'ag' + uid++, X = 840, Y = 430;
    const temple = `${tower(X - 250, Y - 52, 62, 118, C.t2)}${tower(X + 250, Y - 52, 62, 118, C.t2)}${tower(X - 128, Y - 70, 78, 168, C.t)}${tower(X + 128, Y - 70, 78, 168, C.t)}${tower(X, Y - 92, 104, 236, C.t)}${poly(C.t, [[X - 190, Y - 40], [X - 176, Y - 74], [X - 70, Y - 74], [X - 62, Y - 98], [X + 62, Y - 98], [X + 70, Y - 74], [X + 176, Y - 74], [X + 190, Y - 40]])}${rect(C.t, X - 340, Y - 44, 680, 30)}${rect(C.t2, X - 420, Y - 22, 840, 22)}${range(34).map(i => Math.abs(i - 16.5) > 2 ? rect(C.lit, X - 326 + i * 19.4, Y - 37, 7, 14, `opacity="${dark ? .8 : .55}"`) : '').join('')}<path fill="${C.lit}" opacity="${dark ? .95 : .8}" d="M${X - 12} ${Y}v-34l12-16 12 16v34z"/>${poly(C.t, [[X - 44, Y - 40], [X, Y - 88], [X + 44, Y - 40]])}`;
    return scene(`<defs><linearGradient id="${g}" x2="0" y2="1">${C.s.map((c, i) => `<stop offset="${i / 3}" stop-color="${c}"/>`).join('')}</linearGradient><clipPath id="${g}c"><rect y="${Y}" width="1200" height="170"/></clipPath></defs>${rect(`url(#${g})`, 0, 0, 1200, Y)}<circle cx="${X + 62}" cy="${dark ? 130 : 250}" r="${dark ? 40 : 92}" fill="${C.sun}"/>${dark ? range(50).map(i => `<circle cx="${rnd(i) * 1200}" cy="${rnd(i + 60) * 230}" r="${.8 + rnd(i + 9) * 1.3}" fill="#fff" opacity=".7"/>`).join('') : ''}
      ${range(22).map(i => `<ellipse cx="${548 + i * 31}" cy="${Y - 4}" rx="${26 + rnd(i) * 18}" ry="${14 + rnd(i + 5) * 24}" fill="${C.t2}"/>`).join('')}${palm(560, Y, 150, C.t2)}${palm(1120, Y, 190, C.t)}${palm(1170, Y, 130, C.t2)}${temple}
      ${rect(C.w, 0, Y, 1200, 170)}<g clip-path="url(#${g}c)" opacity=".42" transform="translate(0 ${2 * Y}) scale(1 -1)"><g transform="translate(0 0)">${''}</g></g><g clip-path="url(#${g}c)"><g opacity=".4" transform="translate(0 ${2 * Y}) scale(1 -1)">${temple}${palm(1120, Y, 190, C.t)}${palm(560, Y, 150, C.t2)}</g></g>${range(26).map(i => rect('#ffffff', rnd(i) * 1200, Y + 8 + rnd(i + 30) * 150, 40 + rnd(i + 4) * 90, 2, 'opacity=".28"')).join('')}
      ${[[560, 572, 74], [690, 590, 60], [1010, 560, 62], [1120, 586, 84], [880, 592, 54]].map(([x, y, r]) => pad(x, y, r, C.pad)).join('')}${lotus(585, 566, 1.05, ...C.fl)}${lotus(1092, 578, 1.25, ...C.fl)}${lotus(1000, 556, .66, ...C.fl)}`);
  };
}

// --- Phsar Thmey: the art deco market in Phnom Penh, its stepped dome and its umbrellas ---
{
  ART.deco = dark => {
    const C = dark ? { sky: '#0b3a44', ray: '#0f4854', wall: '#f2d27a', sh: '#c89a35', slot: '#5c3a10', c: ['#f0643f', '#1f97a0', '#f7ead0'], g: '#082a32' } : { sky: '#1597a3', ray: '#2aa9b3', wall: '#ffe391', sh: '#f0bc47', slot: '#8a5a12', c: ['#ee5233', '#0b5f69', '#fff8e6'], g: '#0c7480' }, X = 880, Y = 500;
    const tier = (w, y, h, n) => poly(C.wall, [[X - w / 2, y + h], [X - w / 2 + 7, y], [X + w / 2 - 7, y], [X + w / 2, y + h]]) + poly(C.sh, [[X + w * .14, y + h], [X + w * .13, y], [X + w / 2 - 7, y], [X + w / 2, y + h]]) + range(n).map(i => { const s = (w - 30) / n; return rect(C.slot, X - w / 2 + 15 + i * s + s * .3, y + h * .3, s * .4, h * .5) }).join('') + rect('#fff', X - w / 2 - 4, y - 4, w + 8, 6, 'opacity=".75"');
    const wing = s => range(s < 0 ? 2 : 5).map(i => { const w = 92, x = X + s * (190 + i * w), h = 138 - i * 14, l = s > 0 ? x : x - w; return rect(i % 2 ? C.sh : C.wall, l, Y - h, w, h) + rect('#fff', l, Y - h - 4, w, 6, 'opacity=".75"') + range(4).map(k => rect(C.slot, l + 12 + k * 20, Y - h + 20, 9, h * .36)).join('') }).join('');
    const shade = (x, y, r, k) => `<path stroke="${C.c[2]}" stroke-width="4" d="M${x} ${y}v${r * 1.3}"/><path fill="${C.c[k % 3]}" d="M${x - r} ${y + 8}Q${x - r * .8} ${y - r * .72} ${x} ${y - r * .74}Q${x + r * .8} ${y - r * .72} ${x + r} ${y + 8}z"/><path fill="${C.c[(k + 2) % 3]}" d="M${x - r * .34} ${y + 8}Q${x - r * .3} ${y - r * .6} ${x} ${y - r * .74}Q${x + r * .3} ${y - r * .6} ${x + r * .34} ${y + 8}z"/>`;
    return scene(`${rect(C.sky, 0, 0, 1200, 600)}${range(18).map(i => { const a = Math.PI * (1 + i / 18), b = a + Math.PI / 36; return poly(C.ray, [[X, Y], [X + Math.cos(a) * 1300, Y + Math.sin(a) * 1300], [X + Math.cos(b) * 1300, Y + Math.sin(b) * 1300]]) }).join('')}
      ${wing(-1)}${wing(1)}${[[430, 76, 15], [392, 52, 13], [330, 48, 11], [262, 44, 9], [190, 38, 7], [118, 30, 4]].reduce(([out, y], [w, h, n]) => [out + tier(w, y - h, h, n), y - h], ['', Y])[0]}${rect(C.wall, X - 22, Y - 316, 44, 30)}${rect(C.sh, X + 6, Y - 316, 16, 30)}${poly(C.c[0], [[X - 5, Y - 316], [X, Y - 372], [X + 5, Y - 316]])}
      ${range(5).map(i => `<path fill="${C.slot}" d="M${X - 62 + i * 27} ${Y}v-34a8 8 0 0 1 16 0v34z"/>`).join('')}${rect(C.g, 0, Y, 1200, 100)}${range(10).map(i => shade(590 + i * 64 + rnd(i) * 14, Y + 22 + (i % 2) * 30, 38 + rnd(i + 5) * 10, i)).join('')}`);
  };
}

// --- Silk: a sampot hol, its diamonds dyed into the thread before it is woven ---
{
  // One tile, as raw red-green-blue dots.
  function cloth(dark) {
    const W = 320, H = 320, dots = new Uint8Array(W * H * 3);
    const P = (dark ? ['#3b0a2c', '#7a1450', '#f0b23a', '#d8456c', '#123f3f'] : ['#5d0d40', '#9b1a5e', '#ffc44d', '#ef5d7a', '#0f6464']).map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      // The dye runs a little along each thread, so edges are never quite straight.
      const q = Math.floor(x / 2) * 2, j = (rnd(q * .7 + Math.floor(y / 5) * 3.1) - .5) * 7, u = Math.abs(((q + 160) % 160) - 80), v = Math.abs(((Math.floor(y / 4) * 4 + j + 160) % 160) - 80), d = u + v, e = Math.abs(80 - u) + Math.abs(80 - v);
      let k = 0;
      if (d < 10) k = 2; else if (d < 20) k = 3; else if (d < 30) k = 0; else if (d < 37) k = 2; else if (d < 52) k = 1; else if (d < 58) k = 4; else if (d < 66) k = 2; else if (d < 74) k = 0; else if (d < 79) k = 3;
      if (e < 9) k = 2; else if (e < 18) k = 4; else if (e < 25) k = 2; else if (e < 34) k = 1; else if (e < 40 && d > 79) k = 3;
      const s = .9 + .1 * (x % 2) + .07 * (y % 2) + (rnd(x * 1.3 + y * 7.7) - .5) * .09, o = (y * W + x) * 3; for (let i = 0; i < 3; i++) dots[o + i] = Math.min(255, P[k][i] * s);
    }
    return { W, H, dots };
  }
  ART.silkCloth = cloth;
}
