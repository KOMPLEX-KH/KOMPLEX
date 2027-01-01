// Simple drawings made for the short lessons. Run through build.mjs.
const T = (x, y, s, o = "") => `<text x="${x}" y="${y}" ${o}>${s}</text>`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="'Kantumruy Pro','Noto Sans Khmer','Khmer Sangam MN',sans-serif" font-size="20" fill="#26323a"><defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#26323a"/></marker></defs><rect width="${w}" height="${h}" rx="16" fill="#fbfaf5"/>${body}</svg>`;
const L = (x1, y1, x2, y2, o = 'stroke="#26323a" stroke-width="3"') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${o}/>`;
const arrow = (d, o = "") => `<path d="${d}" fill="none" stroke="#26323a" stroke-width="3" marker-end="url(#a)" ${o}/>`;
const mid = 'text-anchor="middle"';
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const plot = (path, xl, yl, extra = "") => svg(640, 380, `${arrow("M70 320V40")}${arrow("M70 320H600")}<path d="${path}" fill="none" stroke="#c9442b" stroke-width="5"/>${extra}${T(600, 356, xl, 'text-anchor="end"')}${T(84, 52, yl)}`);

export default {
  "young.svg": svg(760, 380, `
    <rect x="40" y="170" width="46" height="40" rx="6" fill="#f2b632"/>${T(63, 245, "S", mid)}
    ${many(3, (i) => `<path d="M${120 + i * 36} ${150 - i * 14}q26 ${40 + i * 14} 0 ${80 + i * 28}" fill="none" stroke="#f2b632" stroke-width="3"/>`)}
    <path d="M250 40V145M250 165V215M250 235V340" stroke="#26323a" stroke-width="9"/>
    ${many(6, (i) => `<path d="M250 ${155 - 24 * (i + 1)}A${24 * (i + 1)} ${24 * (i + 1)} 0 0 1 250 ${155 + 24 * (i + 1)}M250 ${225 - 24 * (i + 1)}A${24 * (i + 1)} ${24 * (i + 1)} 0 0 1 250 ${225 + 24 * (i + 1)}" fill="none" stroke="#1f7f86" stroke-width="2" opacity="${0.9 - i * 0.12}"/>`)}
    ${L(250, 155, 620, 120, 'stroke="#c9442b" stroke-width="3"')}${L(250, 225, 620, 120, 'stroke="#c9442b" stroke-width="3"')}
    ${many(9, (i) => `<rect x="620" y="${50 + i * 32}" width="26" height="17" fill="#f2b632" opacity="${1 - Math.abs(i - 4) * 0.17}"/>`)}
    <path d="M620 40V340" stroke="#26323a" stroke-width="5"/>
    ${T(222, 198, "a", 'text-anchor="end"')}${L(234, 158, 234, 222)}${arrow("M262 358H612", 'marker-start="url(#a)"')}${T(437, 348, "D", mid)}
    ${T(660, 190, "x = 0")}${T(660, 126, "x = ki")}`),
  "diode.svg": svg(760, 300, `
    <rect x="200" y="70" width="180" height="110" fill="#f0a58f"/><rect x="380" y="70" width="180" height="110" fill="#9ccfd3"/>
    ${T(290, 60, "p", `${mid} font-weight="700" font-size="26"`)}${T(470, 60, "n", `${mid} font-weight="700" font-size="26"`)}
    ${many(6, (i) => `<circle cx="${232 + (i % 3) * 46}" cy="${103 + (i > 2) * 44}" r="11" fill="#fbfaf5" stroke="#26323a" stroke-width="3"/>`)}
    ${many(6, (i) => `<circle cx="${432 + (i % 3) * 46}" cy="${103 + (i > 2) * 44}" r="11" fill="#26323a"/>`)}
    <rect x="368" y="70" width="24" height="110" fill="#fbfaf5" opacity=".65"/>
    ${L(60, 125, 200, 125)}${L(560, 125, 700, 125)}${arrow("M90 95H160")}${T(125, 82, "I", mid)}${T(60, 158, "+", 'font-size="30" font-weight="700"')}${T(690, 158, "−", 'font-size="30" font-weight="700"')}
    <circle cx="210" cy="226" r="9" fill="#fbfaf5" stroke="#26323a" stroke-width="3"/>${T(230, 233, "ប្រហោង")}<circle cx="440" cy="226" r="9"/>${T(460, 233, "អេឡិចត្រុង")}
    ${L(300, 268, 360, 268)}<path d="M360 250V286L392 268z"/>${L(393, 250, 393, 286, 'stroke="#26323a" stroke-width="4"')}${L(393, 268, 450, 268)}`),
  "bohr.svg": svg(760, 420, `
    ${[[1, 370, "-13.6"], [2, 210, "-3.4"], [3, 150, "-1.51"], [4, 118, "-0.85"]].map(([n, y, e]) => `${L(120, y, 600, y)}${T(104, y + 7, `n = ${n}`, 'text-anchor="end"')}${T(614, y + 7, `${e} eV`)}`).join("")}
    ${L(120, 70, 600, 70, 'stroke="#26323a" stroke-width="2" stroke-dasharray="7 7"')}${T(104, 77, "n = ∞", 'text-anchor="end"')}${T(614, 77, "0 eV")}
    ${arrow("M190 210V362", 'style="stroke:#7a4fb5"')}${arrow("M240 150V362", 'style="stroke:#7a4fb5"')}${arrow("M290 118V362", 'style="stroke:#7a4fb5"')}${T(240, 402, "លីម៉ាន់", `${mid} style="fill:#7a4fb5"`)}
    ${arrow("M390 150V202", 'style="stroke:#c9442b"')}${arrow("M440 118V202", 'style="stroke:#1f7f86"')}${T(415, 245, "បាល់មែរ", mid)}
    ${arrow("M540 118V142", 'style="stroke:#8a5a12"')}${T(540, 182, "ប៉ាសិន", mid)}`),
  "tropism.svg": svg(760, 380, `
    <circle cx="660" cy="80" r="38" fill="#f2b632"/>${many(8, (i) => L(660 + Math.cos(i * 0.785) * 48, 80 + Math.sin(i * 0.785) * 48, 660 + Math.cos(i * 0.785) * 64, 80 + Math.sin(i * 0.785) * 64, 'stroke="#f2b632" stroke-width="5"'))}
    <rect x="60" y="320" width="640" height="20" rx="6" fill="#8a5a3a"/>
    <path d="M330 320C330 230 340 170 430 110" fill="none" stroke="#4d8b4a" stroke-width="44"/>
    <path d="M316 320C316 226 326 158 420 96" fill="none" stroke="#c9442b" stroke-width="10" stroke-dasharray="4 9" stroke-linecap="round"/>
    <path d="M430 110c40-50 80-44 100-30-20 34-64 44-100 30z" fill="#6bab62"/>
    ${arrow("M600 110L490 150", 'style="stroke:#d99a10"')}${T(560, 168, "ពន្លឺ", mid)}
    ${arrow("M220 190L306 204")}${T(206, 170, "អុកស៊ីនច្រើន", mid)}${T(206, 232, "កោសិកាលូតវែងជាង", mid)}`),
  "pyramid.svg": svg(760, 400, [["ពស់", "20 kJ", "#c9442b"], ["កង្កែប", "200 kJ", "#e88b3a"], ["កណ្តូប", "2 000 kJ", "#f2b632"], ["ស្រូវ", "20 000 kJ", "#6bab62"]].map(([n, e, c], i) => {
    const w = (k) => 90 + k * 105, y = 30 + i * 86;
    return `<path fill="${c}" d="M${300 - w(i) / 2} ${y}H${300 + w(i) / 2}L${300 + w(i + 1) / 2} ${y + 80}H${300 - w(i + 1) / 2}z"/>${T(300, y + 50, n, `${mid} font-weight="700" font-size="22"`)}${T(570, y + 50, e, 'font-weight="700"')}${i < 3 ? T(700, y + 92, "10%", mid) + arrow(`M700 ${y + 118}V${y + 102}`) : ""}`;
  }).join("")),
  "carbon.svg": svg(760, 420, `
    <rect x="260" y="24" width="240" height="62" rx="31" fill="#9ccfd3"/>${T(380, 63, "CO₂ ក្នុងខ្យល់", `${mid} font-weight="700"`)}
    <rect x="0" y="352" width="760" height="68" fill="#b98a5e"/>
    <path d="M150 352V262" stroke="#7a5230" stroke-width="18"/><circle cx="150" cy="226" r="56" fill="#6bab62"/>${T(150, 233, "រុក្ខជាតិ", mid)}
    <ellipse cx="390" cy="284" rx="72" ry="40" fill="#e88b3a"/>${T(390, 291, "សត្វ", mid)}
    <path d="M590 352V250h34v-42h26v42h54v102z" fill="#8b98a0"/>${T(648, 306, "រោងចក្រ", mid)}
    ${arrow("M262 76Q170 96 156 160")}${T(108, 112, "រស្មីសំយោគ", mid)}${arrow("M214 244L314 274")}${T(262, 236, "ស៊ី", mid)}${arrow("M392 240V96")}${T(404, 176, "ដង្ហើម")}${arrow("M638 200Q620 90 508 62")}${T(648, 112, "ចំហេះ", mid)}
    ${arrow("M390 326V380H250")}${T(150, 394, "រលួយក្នុងដី", mid)}${T(650, 394, "ឥន្ធនៈហ្វូស៊ីល", mid)}`),
  "enzyme-temp.svg": plot("M80 312C190 290 260 200 330 110C372 58 408 58 436 130C456 200 470 312 480 318", "សីតុណ្ហភាព (°C)", "សកម្មភាព", `${L(384, 72, 384, 320, 'stroke="#26323a" stroke-width="2" stroke-dasharray="6 6"')}${T(384, 346, "40-45", mid)}`),
  "enzyme-ph.svg": plot("M150 318C210 310 250 80 330 74C410 80 450 310 510 318", "pH", "សកម្មភាព", `${L(330, 74, 330, 320, 'stroke="#26323a" stroke-width="2" stroke-dasharray="6 6"')}${T(330, 346, "7", mid)}${T(160, 346, "4", mid)}${T(500, 346, "9", mid)}`),
  "enzyme-substrate.svg": plot("M72 318C130 150 230 96 580 88", "កំហាប់ស៊ុបស្ត្រាត", "ល្បឿនប្រតិកម្ម", `${L(70, 82, 590, 82, 'stroke="#26323a" stroke-width="2" stroke-dasharray="6 6"')}${T(590, 72, "អតិបរមា", 'text-anchor="end"')}`),
};
