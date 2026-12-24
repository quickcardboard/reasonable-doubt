// The rooms, as linoprints. One colour rule:
//   the room's own hue = furniture, white = evidence you can change (nothing else in the room is white), marmalade = tampered with, red = Crumb.
// Evidence is drawn in currentColor; style.css turns it marmalade once touched.
import { cut, gouges } from './lino.js';

const E = 'currentColor', K = 'var(--k)', D = 'var(--d)', T = 'var(--t)', L = 'var(--l)', H = 'var(--h)', B = 'var(--pale)', P = '#fff1d8', S = '#d9b48c', R = '#ff5340';
const line = (d, c = K, w = 1.6) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const shade = d => `<path d="${d}" fill="${K}" opacity=".2"/>`;

// Marmalade money: oranges and leaves on the wallpaper.
const sprig = (x, y, m) => { const q = v => x + m * v; return `
  <path d="M${q(0)} ${y + 24}Q${q(-5)} ${y + 6} ${q(3)} ${y - 8}" stroke="${L}" stroke-width="2" fill="none"/>
  <path d="M${q(0)} ${y + 12}Q${q(-15)} ${y + 11} ${q(-17)} ${y - 3}Q${q(-3)} ${y - 3} ${q(0)} ${y + 12}z" fill="${L}"/>
  <path d="M${q(0)} ${y + 20}Q${q(13)} ${y + 20} ${q(17)} ${y + 8}Q${q(4)} ${y + 6} ${q(0)} ${y + 20}z" fill="${L}"/>
  <circle cx="${q(5)}" cy="${y - 13}" r="8" fill="${L}"/><path d="M${q(5)} ${y - 18}V${y - 8}M${q(0)} ${y - 15}L${q(10)} ${y - 11}M${q(0)} ${y - 11}L${q(10)} ${y - 15}" stroke="${T}" stroke-width="1.3" fill="none"/>
  <path d="M${q(-1)} ${y + 10}L${q(-12)} ${y + 1}M${q(3)} ${y + 18}L${q(13)} ${y + 11}" stroke="${T}" stroke-width="1.2" fill="none"/>`; };
const book = (x, y, w, h, lean = 0) => `<g transform="rotate(${lean} ${x} 197)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${K}"/>${line(`M${x + 2} ${y + 6}h${w - 4}M${x + 2} ${y + 9}h${w - 4}M${x + 2} ${y + h - 6}h${w - 4}`, H, 1)}</g>`;
const drawer = (x, y) => `<rect x="${x}" y="${y}" width="32" height="17" fill="${D}"/>${line(`M${x + 3} ${y + 3}h26v11h-26z`, L, 1)}<circle cx="${x + 16}" cy="${y + 9}" r="2.2" fill="${H}"/>`;

// Plain walls and floor either side, for when the room is narrower than the screen.
const sides = `<path d="M-900-900h2160v1206H-900z" fill="${T}"/><path d="M-900 303h2160v30H-900z" fill="${D}"/><path d="M-900 331h2160v107H-900z" fill="${K}"/><path d="M-900 437h2160v20H-900z" fill="${P}"/>`;
const study = sides + cut(`
  <rect x="-5" y="-5" width="370" height="450" fill="${T}"/>
  ${[0, 1, 2, 3, 4].flatMap(r => [-2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8].map(c => sprig(c * 58 + (r % 2 ? 29 : 0) + 6, 128 + r * 46, (r + c) & 1 ? 1 : -1))).join('')}
  <path d="M100 140L150 128 366 392V445H226L100 234z" fill="${H}" opacity=".24"/>
  <rect x="-5" y="306" width="370" height="27" fill="${D}"/><rect x="-5" y="303" width="370" height="4" fill="${L}"/>
  ${[0, 1, 2, 3, 4, 5].map(i => line(`M${i * 64 + 4} 312h52v15h-52z`, L, 1.2)).join('')}
  <rect x="-5" y="331" width="370" height="114" fill="${K}"/>
  ${[-3, -2, -1, 0, 1, 2, 3].map(i => line(`M${180 + i * 52} 333L${180 + i * 86} 442`, T, 1.4)).join('')}`) +
  gouges(0, 336, 360, 100, { count: 46, len: 26, fill: D, width: 1.8 }) + cut(`
  <path d="M3 116h108v5H3z" fill="${K}"/><circle cx="3" cy="118" r="5" fill="${K}"/><circle cx="111" cy="118" r="5" fill="${K}"/>
  <path d="M4 121h18q2 50-6 72 7 12 1 44H2z" fill="${K}"/><path d="M110 121H90q0 48 9 72-9 12-4 44h17z" fill="${K}"/>
  ${line('M8 124q2 60-2 108M14 124q3 40-3 66M103 124q-1 50 4 108M97 124q0 34 5 62', L, 1.4)}<path d="M8 191h11v5H7zM98 191h12v5H99z" fill="${H}"/>
  <path d="M10 296h126v8H10z" fill="${K}"/><path d="M24 304h9l-2 14 4 8-5 34h-3l-5-34 4-8zM112 304h9l-2 14 4 8-5 34h-3l-5-34 4-8z" fill="${K}"/>${line('M14 299h116M27 312h4M115 312h4M27 326h4M115 326h4', H, 1)}
  <path d="M192 286h160v9H192z" fill="${K}"/><path d="M201 295h45v64l-5 15h-7l-4-13h-14l-4 13h-7l-4-15zM298 295h45v64l-5 15h-7l-4-13h-14l-4 13h-7l-4-15z" fill="${K}"/><path d="M246 295h52v7q-26 0-26 7-1-7-26-7z" fill="${K}"/>
  ${line('M196 289h150', H, 1)}${[301, 322, 341].map(y => drawer(207, y) + drawer(304, y)).join('')}
  <path d="M220 197h128v6H220z" fill="${K}"/><path d="M230 203h7q0 12 9 13-14 5-16-13zM338 203h-7q0 12-9 13 14 5 16-13z" fill="${K}"/>${line('M224 199h118', H, 1)}
  ${book(229, 157, 10, 40)}${book(241, 164, 12, 33)}${book(255, 151, 8, 46)}${book(268, 160, 11, 37, 9)}`);

// Delft tiles, a hatch of pans, a table and a chequered floor.
const tile = (x, y, kind) => kind ? `<path d="M${x + 15} ${y + 24}V${y + 13}" stroke="${L}" stroke-width="1.6" fill="none"/><path d="M${x + 15} ${y + 14}q-7-1-6-8 4 0 6 4 2-4 6-4 1 7-6 8zM${x + 15} ${y + 22}q-6 0-7-6 6 0 7 6zM${x + 15} ${y + 22}q6 0 7-6-6 0-7 6z" fill="${L}"/>`
  : `<path d="M${x + 15} ${y + 8}l7 7-7 7-7-7z" fill="${L}"/><circle cx="${x + 15}" cy="${y + 15}" r="2.2" fill="${T}"/>`;
const pan = (x, r, l) => `<path d="M${x - 1.5} 124h3v${l}h-3z" fill="${K}"/><circle cx="${x}" cy="${124 + l + r - 2}" r="${r}" fill="${K}"/>${line(`M${x - r + 5} ${124 + l + r}q1-${r - 5} ${r - 4}-${r - 3}`, H, 1.4)}`;
const kitchen = sides + cut(`
  ${Array.from({ length: 7 }, (_, r) => Array.from({ length: 18 }, (_, c) => tile(c * 30 - 90, 100 + r * 30, (r + c) & 1)).join('')).join('')}
  <path d="M-95 303h550v28H-95z" fill="${D}"/><path d="M-95 300h550v4H-95z" fill="${L}"/>`) +
  `<path d="${Array.from({ length: 19 }, (_, c) => `M${c * 30 - 90} 100V300`).join('')}${Array.from({ length: 7 }, (_, r) => `M-90 ${100 + r * 30}H450`).join('')}" stroke="${D}" stroke-width="1.4"/>` + cut(`
  <path d="M-900 331h2160v107H-900z" fill="${T}"/>
  ${[0, 1, 2, 3].map(r => { const y = [331, 350, 375, 406][r], b = [350, 375, 406, 440][r], w = v => 1 + (v - 331) / 90;
    return [-4, -3, -2, -1, 0, 1, 2, 3].filter(i => (i + r) & 1).map(i => `<path d="M${180 + i * 50 * w(y)} ${y}L${180 + (i + 1) * 50 * w(y)} ${y} ${180 + (i + 1) * 50 * w(b)} ${b} ${180 + i * 50 * w(b)} ${b}z" fill="${L}"/>`).join(''); }).join('')}
  <path d="M112 121h118v4H112z" fill="${K}"/>`) + cut(pan(128, 13, 14) + pan(160, 17, 20) + pan(192, 11, 12) + pan(216, 9, 18)) + gouges(0, 336, 360, 100, { count: 34, len: 22, fill: D, width: 1.6 }) + cut(`
  <path d="M104 270h126v9H104z" fill="${K}"/><path d="M112 279h9l-2 66h-6zM213 279h9l-1 66h-6zM121 279h92v9h-92z" fill="${K}"/>${line('M110 273h114M126 284h82', H, 1)}
  <path d="M278 112h26v112h-26z" fill="${K}"/><path d="M272 214h38v12h-38z" fill="${K}"/>${line('M284 120v88', H, 1.4)}`);

// A stage cut in half: painted scenery above, the cellar below.
const theatre = `<path d="M-900-900h2160V318H-900z" fill="${T}"/><path d="M-900 318h2160v120H-900z" fill="${D}"/><path d="M-900 437h2160v20H-900z" fill="${P}"/>` + cut(`
  <circle cx="262" cy="188" r="30" fill="${L}"/><circle cx="252" cy="181" r="5" fill="${T}"/><circle cx="270" cy="198" r="7" fill="${T}"/>
  <path d="M-100 318V262l40-20 44 22 40-34 34 26 26-12 30 24 38-14 40 20 44-26 38 18 40-28 46 30 100-20v70z" fill="${D}"/>
  <path d="M60 318V226h10v-10h8v10h8v-10h8v10h8v-10h8v10h10v92zM86 216v-34l9-16 9 16v34z" fill="${L}"/><path d="M80 318v-26q8-14 18 0v26zM90 240h9v16h-9z" fill="${D}"/>
  <path d="M-100 318h560v5h-560z" fill="${H}"/><path d="M-100 323h560v11h-560z" fill="${L}"/>${[...Array(18)].map((_, i) => line(`M${i * 32 - 95} 325v8`, K, 1.4)).join('')}
  <path d="M-10 334h9v104h-9zM62 334h9v104h-9zM290 334h9v104h-9zM361 334h9v104h-9z" fill="${K}"/><path d="M-100 334h560v6h-560z" fill="${K}"/>
  <path d="M8 392h40v40H8zM304 402h34v30h-34z" fill="${T}"/>${line('M8 392l40 40M48 392L8 432M304 402l34 30M338 402l-34 30', K, 2)}<path d="M312 376h22v26h-22z" fill="${T}"/>
  <path d="M8 60h344v64H8z" fill="${D}"/><path d="M-100 118h560v7h-560z" fill="${K}"/>
  <path d="M-100 96h560v14q-28 18-56 0-28 18-56 0-28 18-56 0-28 18-56 0-28 18-56 0-28 18-56 0-28 18-56 0-28 18-56 0-28 18-56 0-28 18-56 0z" fill="${L}"/>${line([...Array(20)].map((_, i) => `M${i * 28 - 92} 100v14`).join(''), D, 2)}
  <path d="M-100 100H14q10 90-4 150 12 40 4 68H-100zM460 100H346q-10 90 4 150-12 40-4 68h114z" fill="${L}"/>${line('M-4 110q8 90-4 200M6 110q6 80-4 130M356 110q-6 80 4 130M366 110q-8 90 4 200', D, 3)}`);

// A cabin: riveted walls, a shelf that runs from the porthole towards the door, and a bunk.
const ship = `<path d="M-900-900h2160V338H-900z" fill="${T}"/><path d="M-900 338h2160v100H-900z" fill="${D}"/><path d="M-900 437h2160v20H-900z" fill="${P}"/>` + cut(`
  ${[-2, -1, 0, 1, 2, 3, 4, 5].map(i => line(`M${i * 62 + 6} 100v224`, D, 1.6)).join('')}
  <path d="M-100 96h560v22h-560z" fill="${K}"/><path d="M-100 118h560v5h-560z" fill="${L}"/><path d="M-100 124h560v7h-560z" fill="${D}"/>${[...Array(17)].map((_, i) => `<circle cx="${i * 32 - 78}" cy="107" r="2.4" fill="${H}"/>`).join('')}
  <path d="M-100 324h560v14h-560z" fill="${K}"/>${line('M-100 329h560', L, 1.4)}
  ${[352, 370, 392, 418].map(y => line(`M-100 ${y}h560`, T, 1.4)).join('')}${[[60, 338, 14], [150, 338, 14], [240, 338, 14], [320, 338, 14], [20, 352, 18], [120, 352, 18], [205, 352, 18], [290, 352, 18], [70, 370, 22], [180, 370, 22], [262, 370, 22], [345, 370, 22], [30, 392, 26], [130, 392, 26], [228, 392, 26], [318, 392, 26]].map(([x, y, h]) => line(`M${x} ${y}v${h}`, T, 1.4)).join('')}
  <path d="M4 239h240v7H4z" fill="${K}"/><path d="M22 246h7q0 9 8 11-13 4-15-11zM226 246h-7q0 9-8 11 13 4 15-11z" fill="${K}"/>${line('M8 242h230', H, 1)}
  <path d="M74 268h9v72h-9zM252 268h9v72h-9z" fill="${K}"/><path d="M74 312h187v20H74z" fill="${K}"/>${line('M82 322h170', L, 1.4)}<circle cx="78" cy="266" r="5" fill="${K}"/><circle cx="256" cy="266" r="5" fill="${K}"/>
  <path d="M83 303q82-6 169 0v10H83z" fill="${H}"/><path d="M84 306q0-16 14-17 16-2 22 8l-2 9z" fill="${B}"/>${line('M92 297q8-4 16 0M130 308h112', L, 1.3)}`) + gouges(0, 340, 360, 96, { count: 26, len: 24, fill: K, width: 1.5 });

// The torn top edge of the notebook the panel is written on.
export const tear = cut(`<path d="M-5 437q40-4 80-1t90 0 90-1 110 1v12H-5z" fill="${P}"/>`);

const bust = {
  cat: `<path d="M8 92q0-22 16-28h20q16 6 16 28z" fill="${K}"/><path d="M14 45L9 14l17 13h16l17-13-5 31q0 21-20 22-20-1-20-22z" fill="${P}"/>
    <path d="M34 27h8l17-13-5 31q0 21-20 22 7-18 0-40z" fill="${S}"/><path d="M13 21l9 8-6 7zM55 21l-9 8 6 7z" fill="${K}"/>
    <path d="M19 42q6-6 12-1-5 7-12 1zM37 41q6-5 12 1-7 6-12-1z" fill="${K}"/>${line('M18 38l13 2M50 38l-13 2', K, 2)}<path d="M31 51h6l-3 4z" fill="${R}"/>
    ${line('M34 55v3q-4 4-7 1M34 58q4 4 7 1M22 52L6 49M22 55L7 58M46 52l16-3M46 55l15 3M30 30v5M34 29v6M38 30v5', K, 1.2)}
    <path d="M20 65q14 8 28 0v5q-14 7-28 0z" fill="${R}"/><circle cx="34" cy="74" r="3.6" fill="${P}"/>`,
  victor: `<path d="M-2 92q0-20 17-24l13-5h12l13 5q15 4 15 24z" fill="${K}"/><path d="M25 62l9 14 9-14v-8H25z" fill="${S}"/><path d="M34 74l-10-6v12zM34 74l10-6v12z" fill="${R}"/>
    <path d="M17 38q-1-20 17-21 17 1 17 21 0 14-7 22-10 9-20 0-7-8-7-22z" fill="${P}"/><path d="M34 17q17 1 17 21 0 14-7 22-5 5-10 5 6-22 0-48z" fill="${S}"/>
    <path d="M15 40q-5-28 21-29 20-1 18 29-4-5-4-13-13 1-22-7-3 11-10 12z" fill="${K}"/>${line('M24 17q12-6 24 5M22 21q14-4 26 5', H, 1.2)}
    ${line('M21 38q5-3 9 0M38 38q4-3 9 0', K, 2)}<path d="M22 39h7q-3 5-7 0zM39 39h7q-4 5-7 0z" fill="${K}"/>${line('M35 39l3 9-5 1', K, 1.4)}<circle cx="42.5" cy="40" r="6.5" fill="none" stroke="${K}" stroke-width="1.4"/>${line('M48 45q4 14 0 26', K, 1)}
    <path d="M34 52q-5-3-10 1-5 4-9-1 1 9 10 7 6-1 9-4 3 3 9 4 9 2 10-7-4 5-9 1-5-4-10-1z" fill="${K}"/>`,
  odette: `<path d="M2 92q2-18 16-22l11-5h10l11 5q14 4 16 22z" fill="${K}"/><path d="M28 56h12v13q-6 7-12 0z" fill="${S}"/>
    <path d="M12 62Q7 10 34 11q27-1 22 51-9 3-12-2V36H22v24q-3 5-10 2z" fill="${K}"/>
    <path d="M20 36q0-16 14-16t14 16q0 16-6 22-8 9-16 0-6-6-6-22z" fill="${P}"/><path d="M34 20q14 0 14 16 0 16-6 22-4 4-8 5 5-22 0-43z" fill="${S}"/>
    <path d="M14 34Q18 12 34 13t21 21q-9 0-21-9-9 9-20 9z" fill="${K}"/><path d="M13 27q20-12 43 0v5q-22-11-43 0z" fill="${H}"/><path d="M50 28q-4-16 9-24 5 14-4 25z" fill="${H}"/>${line('M52 26q1-10 6-17M18 40q-3 9-2 18M52 40q2 9 0 18', T, 1.2)}
    <path d="M22 40q4-4 9 0-4 4-9 0zM37 40q5-4 9 0-4 4-9 0z" fill="${K}"/>${line('M22 36q4-3 9-1M37 35q5-2 9 1M34 42l2 7-4 1', K, 1.3)}<path d="M29 55l3-2 2 1 2-1 3 2q-5 5-10 0z" fill="${R}"/><circle cx="17" cy="59" r="2.5" fill="${P}"/><circle cx="51" cy="59" r="2.5" fill="${P}"/>`,
  bram: `<path d="M-3 92q0-19 16-23h42q15 4 15 23z" fill="${K}"/>${line('M14 71l6 21M54 71l-6 21', H, 2)}
    <path d="M19 34h30v20q-15 12-30 0z" fill="${P}"/><path d="M34 34h15v20q-7 6-15 6z" fill="${S}"/><path d="M34 40l5 10q-5 5-10 1z" fill="${S}"/>${line('M35 40l4 9q-4 5-9 2', K, 1.3)}
    <path d="M17 44q6 8 12 7 5-3 10 0 7 1 12-7 5 20-5 29l-4 7-4-4-4 6-4-6-5 3-3-7Q12 62 17 44z" fill="${K}"/>${line('M22 56q1 8 6 13M29 58q0 8 3 14M39 58q1 7-2 14M46 56q0 7-4 13', H, 1.2)}
    ${line('M21 38q4-4 8-1M39 37q5-3 8 1', K, 3)}<circle cx="26" cy="41" r="1.7" fill="${K}"/><circle cx="43" cy="41" r="1.7" fill="${K}"/>
    <path d="M1 35q9-8 15-9 1-17 18-17t18 17q8 2 15 10-15-5-33-4T1 35z" fill="${K}"/>${line('M18 25q16-5 32 0M19 21q15-5 30 0M8 32q24-7 50 0', H, 1.2)}<path d="M50 24q2-10 11-11-1 10-11 11z" fill="${H}"/>`,
};
export const portrait = (s, x, part, cleared) => `<g opacity="${cleared ? .4 : 1}">${cut(`<path d="M${x} 92V48q0-8 8-9 2-11 14-13h64q12 2 14 13 8 1 8 9v44z" fill="${L}"/>`)}
  ${gouges(x + 8, 30, 92, 56, { count: 18, len: 18, fill: T, angle: -28 })}
  <svg x="${x - 5}" y="20" width="57" height="72" viewBox="-2 3 70 89">${cut(bust[s.id])}</svg>
  <text class="name" x="${x + 78}" y="57" text-anchor="middle">${s.name}</text><text class="tag" x="${x + 78}" y="72" text-anchor="middle">${part}</text></g>
  ${cleared ? `<g transform="rotate(-9 ${x + 54} 60)">${cut(`<rect x="${x + 10}" y="46" width="88" height="27" fill="${R}"/>`)}<text class="stamp" x="${x + 54}" y="65" text-anchor="middle">Cleared</text></g>` : ''}`;

export const crumb = `<svg class="crumb" viewBox="0 0 76 84" aria-hidden="true">${cut(`<path d="M0 84V14Q2 2 14 0h48q12 2 14 14v70z" fill="${T}"/>`)}${gouges(4, 4, 68, 76, { count: 20, len: 18, fill: L, angle: -28 })}${cut(`
  <path d="M4 88q0-20 18-24l16 8 16-8q18 4 18 24z" fill="${K}"/><path d="M20 66l-6-12 14 8 10 14 10-14 14-8-6 12-18 22z" fill="${D}"/>${line('M15 56l23 26 23-26', H, 1.4)}
  <path d="M24 36h28v20q-14 16-28 0z" fill="${P}"/><path d="M38 36h14v20q-7 8-14 8 4-14 0-28z" fill="${S}"/>
  <path d="M22 34h5v16q-7 2-8-4zM54 34h-5v16q7 2 8-4z" fill="${H}"/><path d="M10 34q6-7 12-7l3-16q13-7 26 0l3 16q7 0 12 7-28-8-56 0z" fill="${K}"/><path d="M24 22q14-5 28 0v5q-14-5-28 0z" fill="${R}"/>
  ${line('M27 39q4-3 8 0M42 38q5-3 9 0M38 42l3 7-5 1M32 57q6-3 12 0', K, 1.6)}<path d="M28 43q3-3 6 0-3 3-6 0z" fill="${K}"/>
  <circle cx="46" cy="44" r="9" fill="${P}"/><circle cx="46" cy="44" r="9" fill="none" stroke="${R}" stroke-width="2.6"/><circle cx="46" cy="44" r="3.8" fill="${K}"/>${line('M53 51l13 17', R, 3.6)}${line('M39 35q7-5 14 0', K, 2)}`)}</svg>`;

const glass = (x, lip) => `<path d="M${x} 261h18q1 14-6 19l-1 11 6 4v2H${x + 1}v-2l6-4-1-11q-7-5-6-19z" fill="${E}"/>${shade(`M${x + 11} 261h7q1 14-6 19z`)}${line(`M${x + 2} 269q7 3 14 0`, K, 1.2)}${lip ? `<path d="M${x + 1} 259l4-1 2 1 4 1q-3 9-10-1z" fill="${R}"/>` : ''}`;
const boot = (x, y) => `<g transform="translate(${x} ${y}) rotate(80)"><path d="M-5-8q5-6 10 0 2 9-2 16h-6q-4-8-2-16zM-4 11h8q1 8-4 8t-4-8z" fill="${E}"/>${line('M-3-6h6M-3-2h6M-3 2h5', K, 1.2)}</g>`;
const shards = (x, y) => `<path d="M${x} ${y}l9-11 4 13zM${x + 18} ${y + 2}l5-13 7 11-5 3zM${x + 36} ${y}l11-9-1 12z" fill="${E}"/>`;
const hands = { t840: [250, 240], t900: [270, 0], t915: [277, 90], t945: [292, 270], ticking: [280, 200],
  n525: [262, 270], n540: [270, 0], n555: [277, 90], n570: [285, 180], n585: [292, 270] };

const paw = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-4 3q4-6 8 0 1 5-4 4-5 1-4-4z" fill="${E}"/><circle cx="-5" cy="-2" r="1.8" fill="${E}"/><circle cx="-1.8" cy="-5" r="1.8" fill="${E}"/><circle cx="2" cy="-5" r="1.8" fill="${E}"/><circle cx="5" cy="-2" r="1.8" fill="${E}"/></g>`;
const heel = (x, y) => `<g transform="translate(${x} ${y}) rotate(80)"><path d="M0-10q5 3 3 12-3 4-6 0-2-9 3-12z" fill="${E}"/><circle cx="0" cy="9" r="2" fill="${E}"/></g>`;
const fish = `<path d="M0 13Q17-3 41 8L57 0 53 13 58 26 41 18Q17 29 0 13z" fill="${E}"/>${shade('M2 15q18 5 39-1l12-1 5 13-17-8Q17 29 2 15z')}<circle cx="9" cy="11" r="2" fill="${K}"/>${line('M16 7q5 6 0 13M24 9q3 3 0 7M31 10q3 3 0 6M48 8l4 2M49 18l4 2', K, 1.3)}`;
const basket = `<path d="M124 326h78l-7 21q-32 6-64 0z" fill="${E}"/>${shade('M170 326h32l-7 21q-14 3-26 3z')}${line('M128 333h70M130 340h66M138 328v18M150 328v20M163 328v21M176 328v20M188 328v18', K, 1.2)}`;

// hit: tappable box [x, y, w, h]. pin: where red string attaches.
// Rope runs from the chandelier, over two pulleys, to the hook, and off to a knot at the side.
const ropeTo = { up: 150, stage: 256, below: 372 }, hookTo = { free: 186, stage: 288, below: 402, up: 206 };
const lustre = `<path d="M-3 0h6v14h-6zM-46 24q46 22 92 0l3 7q-49 24-98 0z" fill="${E}"/><path d="M-5 12h10l5 24-10 9-10-9z" fill="${E}"/>${[-46, -24, 24, 46].map(x => `<path d="M${x - 4} ${x % 46 ? 23 : 15}h8v10h-8z" fill="${E}"/>`).join('')}${line('M0 6Q-30 6-44 25M0 6Q30 6 44 25', E, 2)}${[-44, -30, -15, 15, 30, 44].map(x => `<path d="M${x} ${44 - Math.abs(x) / 4}l4 8-4 6-4-6z" fill="${E}"/>`).join('')}<path d="M0 46l5 9-5 8-5-8z" fill="${E}"/>${line('M-34 34q34 11 68 0M-4 18h8M-6 28h12', K, 1.4)}`;
const spyglass = `<path d="M0 0l30 3v12L0 18zM30 1h20v16H30zM50-1h9v20h-9z" fill="${E}"/>${shade('M0 12l30 1h20l9 2v4h-9v-2H30v-2L0 18z')}${line('M30 2v14M50 1v16M5 2v14M36 5h9', K, 1.5)}`;
const smear = `<path d="M8 3q6-4 10 1 5-2 6 3-1 5-7 4-8 2-9-8z" fill="${R}" opacity=".85"/>`;
const string = [[0, 0], [5, 5], [11, 8], [18, 9], [25, 7], [30, 2], [29, -4], [23, -6], [16, -4], [9, -6], [3, -5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${E}"/>`).join('');
const auk = `<path d="M-19 0q-5-34 3-50 3-15 16-16 13 1 16 16 8 16 3 50z" fill="${E}"/><path d="M-16-48q2-18 16-18t16 18q-5-6-9-5-4 1-7 5-3-4-7-5-4-1-9 5z" fill="${K}"/>
  <path d="M-19-36q-12 12-8 26 8-3 11-18zM19-36q12 12 8 26-8-3-11-18z" fill="${K}"/><path d="M-4-47h8l-4 7z" fill="${K}"/><circle cx="-6" cy="-50" r="1.6" fill="${K}"/><circle cx="6" cy="-50" r="1.6" fill="${K}"/>${line('M-19-2q-4-14-2-30M19-2q4-14 2-30M-8-30q8 5 16 0M-6-20q6 4 12 0', K, 1.4)}
  <path d="M-15-2h12l2 5h-18zM3-2h12l4 5H1z" fill="${E}"/>${line('M-14 0h11M4 0h11', K, 1.4)}<path d="M-8-37l8 3 8-3v8l-8-3-8 3z" fill="${K}"/>`;
const aukX = { left: 116, right: 238 };
const put = (x, y, art) => `<g class="slide"><g transform="translate(${x} ${y})">${art}</g></g>`;
const away = (cls, x, y, art) => `<g class="${cls}"><g transform="translate(${x} ${y})">${art}</g></g>`;
const none = [0, 0, 0, 0];
const drawn = {
  tube: { hit: [130, 130, 70, 82], draw: s => `<path d="M160 118h10v52h-10z" fill="${E}"/><path d="M156 128h18v6h-18z" fill="${E}"/><path d="M158 168h14l5 14q14 6 12 22h-48q-2-16 12-22z" fill="${E}"/><ellipse cx="165" cy="204" rx="25" ry="6" fill="${K}"/>${shade('M168 118h2v50h2l5 14q14 6 12 22h-12q2-18-9-34z')}${line('M161 146h8M158 178h14M147 192q18-6 36 0', K, 1.4)}${s === 'none' ? '' : `<g transform="translate(165 220) scale(${s === 'left' ? 1 : -1} 1)"><path d="M-14 0l10-7v4H12v6H-4v4z" fill="${E}"/></g>`}` },
  porthole: { hit: [8, 142, 84, 92], draw: s => `<circle cx="50" cy="188" r="39" fill="${E}"/><circle cx="50" cy="188" r="29" fill="${s === 'open' ? K : D}"/>
    <path d="M22 194q7-7 14 0t14 0 14 0 14 0q-3 22-28 23-25-1-28-23z" fill="${L}"/><circle cx="62" cy="174" r="6" fill="${H}"/>${line('M27 203q6-5 12 0t12 0 12 0M34 211q5-4 10 0t10 0', H, 1.4)}
    ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<circle cx="${(50 + 34 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(188 + 34 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="1.9" fill="${K}"/>`).join('')}
    ${s === 'open' ? `<path d="M84 156q20 6 20 32t-20 32q8-32 0-64z" fill="${E}"/><path d="M89 166q9 8 9 22t-9 22q4-22 0-44z" fill="${T}"/>` : `<path d="M30 178l14-14 5 2-17 17zM32 188l24-24 3 3-25 25z" fill="${P}" opacity=".35"/><path d="M84 184h12v8H84z" fill="${E}"/>`}` },
  cabin: { hit: s => s === 'open' ? [258, 138, 98, 202] : [264, 138, 80, 202], draw: s => s === 'open'
    ? `<path d="M264 138h80v202h-80z" fill="${E}"/><path d="M271 146h66v194h-66z" fill="${K}"/><path d="M271 300h66v40h-66z" fill="${T}"/><path d="M285 170h38v92h-38z" fill="${D}"/>${line('M289 175h30v82h-30zM271 300h66', L, 1.6)}<circle cx="315" cy="220" r="2.4" fill="${H}"/><path d="M337 146l18 9v178l-18 7z" fill="${E}"/>${shade('M337 146l18 9v178l-18 7z')}${line('M341 160v160', K, 1.4)}`
    : `<path d="M264 138h80v202h-80z" fill="${E}"/>${shade('M334 138h10v202h-10z')}${line('M271 146h64v194M271 146v194M280 158h46v66h-46zM280 238h46v88h-46z', K, 1.6)}<circle cx="304" cy="184" r="15" fill="${K}"/><circle cx="304" cy="184" r="10" fill="${T}"/><circle cx="329" cy="232" r="4" fill="${K}"/>` },
  trunk: { hit: s => s === 'left' ? [4, 312, 84, 60] : [264, 312, 84, 60], draw: s => put(s === 'left' ? 6 : 266, 314, `<path d="M4 6q36-8 72 0l3 14H1zM2 20h76v30H2z" fill="${E}"/>${shade('M60 4l16 2 3 14-1 30H60z')}<circle cx="14" cy="53" r="5" fill="${E}"/><circle cx="66" cy="53" r="5" fill="${E}"/>${line('M1 20h78M18 5v45M62 5v45M34 34h12', K, 1.8)}<path d="M34 16h12v10H34z" fill="${K}"/><circle cx="14" cy="53" r="1.8" fill="${K}"/><circle cx="66" cy="53" r="1.8" fill="${K}"/>`) },
  penguin: { hit: s => s === 'home' ? none : [aukX[s] - 29, 340, 58, 74], draw: s => s === 'home' ? away('gone out', 304, 372, `<g transform="scale(.8)">${auk}</g>`) : put(aukX[s], 408, auk) },
  telescope: { hit: s => ({ shelf: [98, 216, 68, 26], ledge: [6, 216, 68, 26], left: [8, 404, 72, 30], right: [270, 404, 74, 30], hall: [270, 306, 68, 30], leftheld: [84, 376, 64, 26], rightheld: [206, 376, 64, 26] })[s.split('-')[0]] || none, draw: s => {
    const [at, c] = s.split('-'), art = spyglass + (c === 'cream' ? smear : '');
    if (at === 'gone' || at === 'home') return away('gone out', 280, 316, art);
    if (at === 'sea') return away('gone sea', 20, 200, art);
    if (at === 'hall') return away('through', 275, 314, art);
    if (at.endsWith('held')) return put(aukX[at.slice(0, -4)] - 29, 380, art);
    return at === 'right' ? `<g class="land">${put(276, 410, art)}</g>` : put(...{ shelf: [102, 220], ledge: [10, 220], left: [14, 410] }[at], art);
  } },
  pearls: { hit: s => ({ cased: [180, 206, 52, 36], shelf: [184, 222, 44, 22], ledge: [76, 222, 44, 22], left: [140, 408, 46, 28], right: [188, 408, 46, 28], hall: [288, 288, 44, 24], leftheld: [96, 372, 42, 28], rightheld: [218, 372, 42, 28] })[s] || none, draw: s => {
    if (s === 'cased') return `<path d="M184 222h44v17h-44z" fill="${E}"/><path d="M184 222q-1-13 8-14h28q9 1 8 14z" fill="${E}"/>${shade('M216 208q12 0 12 14v17h-12z')}${line('M184 222h44', K, 2)}<path d="M202 218h8v8h-8z" fill="${K}"/>`;
    if (s === 'gone' || s === 'home') return away('gone out', 290, 304, string);
    if (s === 'sea') return away('gone sea', 34, 200, string);
    if (s === 'hall') return away('through', 292, 300, string);
    if (s.endsWith('held')) return put(aukX[s.slice(0, -4)] - 15, 384, string);
    return s === 'right' ? `<g class="land">${put(194, 422, string)}</g>` : put(...{ shelf: [190, 230], ledge: [82, 230], left: [146, 422] }[s], string);
  } },
  spotlight: { hit: [12, 240, 60, 80], draw: s => `<path d="${s === 'rope' ? 'M52 252L190 112l26 18z' : 'M56 262L120 318h130z'}" fill="${P}" opacity=".2"/><path d="M38 276h6v36h-6zM24 312h34l4 6H20z" fill="${E}"/><g transform="rotate(${s === 'rope' ? -42 : 26} 41 264)"><path d="M22 252h24l12-6v36l-12-6H22q-6-12 0-24z" fill="${E}"/>${shade('M22 268h24l12 4v10l-12-6H22z')}${line('M46 252v24M28 257h11M28 262h11', K, 1.5)}</g>` },
  trap: { hit: s => s === 'open' ? [104, 314, 152, 56] : [104, 312, 152, 26], draw: s => s === 'open'
    ? `<path d="M110 316h140v26H110z" fill="${D}"/><path d="M106 320h7l7 44-7 2zM254 320h-7l-7 44 7 2z" fill="${E}"/><circle cx="109" cy="321" r="4" fill="${E}"/><circle cx="251" cy="321" r="4" fill="${E}"/>`
    : `<path d="M110 317h69v13h-69zM181 317h69v13h-69z" fill="${E}"/>${shade('M110 326h140v4H110z')}${line('M127 318v11M144 318v11M161 318v11M198 318v11M215 318v11M232 318v11', K, 1.3)}<circle cx="172" cy="324" r="2" fill="${K}"/><circle cx="188" cy="324" r="2" fill="${K}"/>` },
  rope: { hit: [204, 122, 132, 82], draw: s => {
    const [state, on, c] = s.split('-'), burnt = state === 'burnt', y = on !== 'free' ? hookTo[on] : state === 'loose' ? 148 : hookTo.free;
    return line(burnt ? 'M150 126v12M152 124h32M214 124h100' : `M150 126V${state === 'loose' && on === 'free' ? 152 : ropeTo[c]}M150 124H314`, E, 3) + (burnt ? line('M184 124l8 6M184 124l9 0M214 124l-8 5M150 138l-4 6M150 138l4 7', E, 1.8) + line('M179 124h5M214 124h5', K, 3.4) : '') +
      line(`M214 126V${y - 12}`, E, 3) + `<path d="M210 ${y - 14}h8v5h-8z" fill="${E}"/>` + line(`M214 ${y - 9}v5q8 1 7 8-3 6-9 3`, E, 3) +
      `<circle cx="150" cy="124" r="6" fill="${E}"/><circle cx="214" cy="124" r="6" fill="${E}"/><circle cx="314" cy="124" r="6" fill="${E}"/><circle cx="150" cy="124" r="2" fill="${K}"/><circle cx="214" cy="124" r="2" fill="${K}"/><circle cx="314" cy="124" r="2" fill="${K}"/>` +
      (state === 'loose' ? line('M314 128q8 20-2 38t4 30', E, 3) : line('M314 128v44', E, 3) + `<path d="M306 170h16l-3 7 4 9h-18l4-9z" fill="${E}"/>${line('M308 178h12M309 173l9 9', K, 1.3)}`) + `<path d="M300 188h28v5h-28z" fill="${E}"/>`;
  } },
  body: { hit: s => ({ stage: [108, 262, 142, 56], below: [108, 377, 142, 56], up: [139, 200, 142, 56] })[s.split('-')[1]], draw: s => {
    const [who, at, fell] = s.split('-');
    const [x, y] = { up: [146, 256], stage: [115, 317], below: [115, 432] }[at];
    return `<g class="${at === 'up' ? 'rise' : at === 'below' || fell ? 'fall' : ''}">${at === 'up' ? line(`M214 206L${x + 22} ${y - 34}M214 206L${x + 108} ${y - 34}`, E, 2.2) : ''}<g transform="translate(${x} ${y})">${puffs}<g transform="translate(6 -20) scale(.7)">${corpse(who)}</g>${cloud}</g></g>`;
  } },
  chandelier: { hit: s => ({ up: [98, 146, 104, 66], stage: [98, 252, 104, 66], below: [98, 368, 104, 64] })[s], draw: s => `<g class="${s === 'up' ? '' : 'fall'}"><g transform="translate(150 ${ropeTo[s]})${s === 'up' ? '' : ' rotate(7 0 30)'}">${lustre}</g></g>` },
  fan: { hit: [68, 284, 42, 36], draw: s => s === 'flat' ? `<path d="M72 314l12-4 6 4 10-3 6 5-14 3H76zM84 308l8-6 3 3-7 5zM98 309l7-3 1 4-6 1z" fill="${E}"/>${line('M78 315l10-2M92 316l8-2', K, 1)}`
    : `<path d="M89 316q-20-4-19-20 8-11 19-11t19 11q1 16-19 20z" fill="${E}"/>${line('M89 315L74 297M89 315L81 290M89 315V287M89 315l8-25M89 315l15-18M73 303q16-10 32 0', K, 1.3)}` },
  door: { hit: [10, 122, 90, 212], draw: s => `<path d="M10 122h90v212H10z" fill="${K}"/>` + (s === 'open'
    ? `<path d="M18 130h74v202H18z" fill="${D}"/><circle cx="70" cy="160" r="11" fill="${B}"/><path d="M18 262q10-16 22-6 10-14 22-2 12-12 30 4v74H18z" fill="${L}"/><path d="M50 332q-2-30 10-58 8 26 26 58z" fill="${H}"/>${line('M34 270v14M42 290v10M78 276v10', H, 1.4)}<path d="M18 130l24 11v182l-24 9z" fill="${E}"/>${shade('M34 137l8 4v182l-8 3z')}<path d="M23 148l13 5v58l-13-1zM23 224l13 1v78l-13 5z" fill="${K}" opacity=".3"/><circle cx="37" cy="220" r="2.6" fill="${K}"/>`
    : `<path d="M17 129h76v203H17z" fill="${E}"/>${shade('M84 129h9v203h-9z')}<path d="M27 141h56v64H27z" fill="${K}"/><circle cx="68" cy="159" r="9" fill="${B}"/><path d="M27 205v-14q9-11 17-3 10-10 19 0 9-7 20 2v15z" fill="${L}"/><path d="M53 141h4v64h-4zM27 171h56v4H27z" fill="${E}"/>${line('M27 218h56v44H27zM27 272h56v48H27zM33 224h44M33 278h44', K, 1.5)}<circle cx="84" cy="240" r="3.6" fill="${K}"/>`) },
  stove: { hit: [236, 226, 112, 112], draw: s => `<path d="M236 226h112v9H236z" fill="${E}"/><path d="M241 235h102v92H241z" fill="${E}"/>${shade('M330 235h13v92h-13zM241 235h102v4H241z')}<path d="M246 327h9v10h-9zM329 327h9v10h-9z" fill="${E}"/>
     <path d="M250 262h50v50h-50z" fill="${K}"/><path d="M308 262h27v22h-27zM308 290h27v22h-27z" fill="${K}"/>${[256, 274, 292, 310, 328].map(x => `<circle cx="${x}" cy="249" r="4" fill="${K}"/>`).join('')}${line('M254 317h42M312 273h18M312 301h18', K, 2)}${line('M313 273h17M313 301h17', E, 1.4)}` +
     (s === 'lit' ? `<path class="flame" d="M254 310q-2-14 6-20 0 8 4 9 1-16 11-25-1 12 6 18 2-4 2-8 10 10 8 26z" fill="#ff9a1f"/><path d="M266 310q0-9 7-14 7 6 6 14z" fill="${P}"/>` : line('M256 304h38M256 296h38M256 288h38', D, 2)) },
  flour: { hit: s => s.startsWith('bag') ? [142, 214, 48, 58] : [104, 350, 170, 32], draw: s => s.startsWith('bag')
    ? `<path d="M147 270q-5-22 1-42l-2-8 8 3 8-4 8 4 9-4 5 5-2 6q6 20 1 40z" fill="${E}"/>${shade('M172 224l7-5 5 5-2 6q6 20 1 40h-13q6-22 2-46z')}${line('M149 229h33M156 240q10-5 19 0M158 246h16M160 251h12', K, 1.4)}`
    : `<ellipse cx="180" cy="390" rx="132" ry="40" fill="${P}" opacity=".2"/><path d="M52 384q8-20 44-26 30-10 78-8 60-3 96 10 36 8 42 26-2 24-44 34-44 12-92 9-66 2-104-14-24-12-20-31z" fill="none" stroke="${E}" stroke-width="2.6" stroke-dasharray="26 5 9 6"/>
      ${[[70, 366], [96, 372], [118, 362], [246, 364], [276, 370], [296, 394], [282, 414], [236, 422], [150, 424], [104, 420], [64, 402], [206, 366]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${E}"/>`).join('')}
      <path d="M140 270q-2-9 4-16l34-12q9 2 9 12 0 12-6 16z" fill="${E}"/><path d="M140 270q-2-9 4-16 6 6 3 16z" fill="${K}"/>${line('M158 254l18-6M160 260l18-5', K, 1.3)}<path d="M112 270q8-9 28-6v6z" fill="${E}"/>${line('M116 276v18M124 278v30M120 300v12', E, 1.8)}` +
      (s.includes('boots') ? boot(128, 360) + boot(156, 353) + boot(188, 361) + boot(218, 354) : '') + (s.includes('shoes') ? heel(134, 362) + heel(160, 355) + heel(188, 363) + heel(214, 356) : '') +
      (s.includes('paws') ? [[118, 368, 70], [142, 372, 80], [172, 369, 86], [202, 373, 92], [232, 368, 96], [258, 371, 100]].map(([x, y, a], i) => `<g class="paw" style="--i:${i}">${paw(x, y - (/boots|shoes/.test(s) ? 0 : 6), a)}</g>`).join('') : '') },
  salmon: { hit: s => s.startsWith('stove') ? [246, 192, 92, 42] : [6, 394, 72, 42], draw: s => {
    const state = s.split('-')[1];
    const it = state === 'eaten' ? `<path d="M0 13q6-9 14-8v16Q6 22 0 13z" fill="${E}"/><circle cx="7" cy="12" r="1.8" fill="${K}"/>${line('M14 13h34M21 6v14M28 7v12M35 8v10M41 9v8M48 13l9-9M48 13l9 9', E, 2.6)}`
      : fish + (state === 'frozen' ? `<path d="M21 17q-1-5 1-6l1-5 2 4 1-6 2 6 3-5 0 6 4-3-2 6q0 7-6 7-5 0-6-4z" fill="${R}"/>` : '') + (state === 'thawed' ? '' : `${line('M-3 1l5 5M4-5l3 7M15-8v7M47-7l-3 7M61 9l-4 2M4 28l3-5M24 32v-6', B, 2)}<path d="M36 23l3 9 3-9zM29 24l2 6 2-6z" fill="${B}"/>`);
    return s.startsWith('stove') ? `<path d="M252 220h70l-4 7h-62zM322 220h18v4h-18z" fill="${E}"/><g transform="translate(258 196)">${it}</g>` + (state === 'frozen' ? '' : line('M270 190q-5-5 0-10M288 188q-5-5 0-10M306 190q-5-5 0-10', B, 1.8)) : `<g transform="translate(11 401)">${it}</g>`;
  } },
  cat: { hit: s => s === 'stove' ? [288, 330, 62, 66] : [120, 304, 86, 46], draw: s => (s === 'basket' ? `<g class="snooze"><path d="M132 330q-1-18 20-20 26-5 38 8 6 6 4 12z" fill="${E}"/>${shade('M160 330q22-4 24-18 12 8 10 18z')}<path d="M130 330q-3-9 2-13l0-9 7 5h8l7-5 0 10q4 7 0 12z" fill="${E}"/>${line('M154 330q3-7 0-13M135 322q3 2 5 0M145 322q3 2 5 0M141 326h3M168 312l3 6M177 313l2 6', K, 1.4)}</g><text class="zzz" x="128" y="304">z</text><text class="zzz two" x="119" y="295">z</text>` : '') + basket +
     (s === 'stove' ? `<g class="sitter"><path d="M300 392q-6-24 8-34h20q14 12 9 34z" fill="${E}"/>${shade('M320 358h8q14 12 9 34h-10q4-20-7-34z')}<path d="M302 352l-3-19 11 8h14l11-8-3 19q-2 12-15 12t-15-12z" fill="${E}"/>${line('M337 388q14 2 10-14', E, 4)}${line('M306 350q3 3 6 0M322 350q3 3 6 0M317 354v2q-3 3-5 1M317 356q3 3 5 1M304 355l-8-1M330 355l8-1M312 392v-10M324 392v-10', K, 1.4)}<path d="M315 353h4l-2 2z" fill="${R}"/></g>` : '') },
  window: { hit: [12, 112, 84, 126], draw: s => `<path d="M20 228V160q0-31 34-32 34 1 34 32v68z" fill="${E}"/><path d="M26 220v-60q1-25 28-26 27 1 28 26v60z" fill="${K}"/>
     <circle cx="67" cy="156" r="11" fill="${B}"/><path d="M63 148q-7 10 3 18-13-2-10-12 2-5 7-6z" fill="${H}"/>${line('M30 152h16M34 157h8M28 205q8-13 15-3 9-17 20 1 8-9 17 2', H, 1.4)}
     <path d="M52 132h4v90h-4zM24 177h60v5H24z" fill="${E}"/><path d="M15 226h78v7H15z" fill="${E}"/>${shade('M15 230h78v3H15z')}` +
    (s === 'open' ? `<path d="M26 220v-60q1-25 28-26 27 1 28 26v60z" fill="${K}"/><path d="M24 160L6 150v82l18-10zM84 160l18-10v82l-18-10z" fill="${E}"/><path d="M20 169l-10-5v24l10-2zM20 194l-10 2v24l10-6zM88 169l10-5v24l-10-2zM88 194l10 2v24l-10-6z" fill="${D}"/><path d="M58 138l-14 26 10-1-9 25 24-32-11 1 9-19z" fill="${P}"/>${line('M32 160l14 30M40 190l12 28M66 172l14 32M58 200l10 20M96 236l26 44M112 226l30 52M130 232l24 42M78 240l18 36M104 262l22 40M146 262l20 34', B, 1.8)}` : '') +
    (s === 'inside' || s === 'outside' ? `<path d="M55 172l9 9 14-6-5 16 9 11-16 1-7 13-4-15-14-3 11-9z" fill="${E}"/><path d="M58 183l6 4 6-3-2 8 4 5-8 1-3 5-2-7-6-2 5-4z" fill="${K}"/>${line('M66 181l12-14M72 200l9 12M50 196l-14 10', E, 1.2)}` : '') +
    (s === 'outside' ? shards(28, 249) : s === 'inside' ? shards(28, 218) : '') },
  clock: { hit: [118, 124, 74, 74], draw: s => `<path d="M155 126l7 5 9-1 4 8 8 4-1 9 5 8-5 8 1 9-8 4-4 8-9-1-7 5-7-5-9 1-4-8-8-4 1-9-5-8 5-8-1-9 8-4 4-8 9 1z" fill="${E}"/><circle cx="155" cy="159" r="22" fill="none" stroke="${K}" stroke-width="1.8"/>
     ${line('M155 140v5M155 173v5M136 159h5M169 159h5M145 142l2 3M165 142l-2 3M145 176l2-3M165 176l-2-3', K, 2)}${shade('M155 126l7 5 9-1 4 8 8 4-1 9 5 8-5 8 1 9-8 4-4 8-9-1-7 5q30-30 0-66z')}
     <g transform="rotate(${hands[s][0]} 155 159)"><path d="M153 162l-1-10 3-6 3 6-1 10z" fill="${K}"/></g><g transform="rotate(${hands[s][1]} 155 159)"><path d="M154 163l-.5-16 1.5-6 1.5 6-.5 16z" fill="${K}"/></g>` +
     (s === 'ticking' ? line('M117 146q-6 13 0 26M193 146q6 13 0 26', E, 3) : s[0] === 't' ? line('M174 134l-7 9 7 4-6 8 4 4', K, 1.6) : '') },
  ledger: { hit: [284, 146, 62, 62], draw: s => s === 'shelf' ? `<path d="M291 150q11-3 22 0v47h-22z" fill="${E}"/>${shade('M305 149l8 1v47h-8z')}${line('M293 157h18M293 160h18M293 188h18M302 168v10M298 170q4-4 8 0-9 3 0 6-4 4-8 0', K, 1.3)}`
     : (s === 'desk' ? `<rect x="292" y="151" width="20" height="45" fill="none" stroke="${E}" stroke-dasharray="3 3" stroke-width="2"/>` : '') +
       `<path d="M248 270q12-8 24 0 12-8 24 0v17h-48z" fill="${E}"/>${shade('M272 270q12-8 24 0v17h-24z')}${line('M272 270v16M253 273h13M278 273h12M253 277h10M253 281h12M278 277h13', K, 1.2)}<path d="M280 280h11v3h-11z" fill="${R}"/>` },
  glasses: { hit: [12, 250, 58, 52], draw: s => glass(s === 'two' ? 17 : 30, s === 'lipstick') + (s === 'two' ? glass(43) : '') },
  ashtray: { hit: [80, 252, 56, 50], draw: s => (s === 'cigar' ? `<path d="M99 284l25-16 5 7-23 14z" fill="${E}"/>${line('M109 278l4 6M112 276l4 6', K, 1.4)}<path d="M124 268l4-2 4 6-3 3z" fill="${R}"/>${line('M130 263q-7-6 0-12 6-5 0-11', E, 2)}` : '') +
     `<path d="M85 284l6 2h34l6-2-4 11-8 2H97l-8-2z" fill="${E}"/>${line('M93 290h30M98 293l3 2M106 293l2 2M114 293l-2 2', K, 1.2)}` },
  phone: { hit: [196, 238, 52, 50], draw: s => `<path d="M202 287q-1-8 6-12l5-12h18l5 12q7 4 6 12z" fill="${E}"/><path d="M198 262q-5-15 11-16 13-3 26 0 16 1 11 16l-11 2-3-8h-20l-3 8z" fill="${E}"/>${shade('M224 263h7l5 12q7 4 6 12h-14zM230 245l5 1q16 1 11 16l-11 2-3-8z')}<circle cx="222" cy="275" r="8" fill="${K}"/><circle cx="222" cy="275" r="3" fill="${E}"/>${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${(222 + 5.5 * Math.cos(a / 57.3)).toFixed(1)}" cy="${(275 + 5.5 * Math.sin(a / 57.3)).toFixed(1)}" r="1.1" fill="${E}"/>`).join('')}` +
     (s === 'intact' ? line('M203 284q-12 2-11 9t4 8-4 8 4 8-2 9', E, 2.4) : line('M203 284q-11 2-10 11M190 318q5 3 2 8 0 5 6 6', E, 2.4) +
       `<g transform="translate(216 314) ${s === 'left' ? 'scale(-1 1)' : ''}"><path d="M-7 8L14-9l1 3L-4 11zM-7-4L14 12l1-3L-4-7z" fill="${P}"/><circle cx="-11" cy="11" r="5" fill="none" stroke="${E}" stroke-width="3"/><circle cx="-11" cy="-7" r="5" fill="none" stroke="${E}" stroke-width="3"/></g>`) },
  diary: { hit: [298, 238, 52, 50], draw: s => `<path d="M301 287l7-29h33l7 29z" fill="${E}"/>${shade('M301 287l1-4h45l1 4z')}${line('M313 255v6M319 255v6M325 255v6M331 255v6M337 255v6', H, 1.8)}` + (s !== 'blank' ? `<text x="324.5" y="280" text-anchor="middle" class="ink">${s === 'victor' ? 'V. 9' : 'O.'}</text>` : line('M311 267h27M310 272h29M309 277h31', K, 1)) },
  rug: { hit: [112, 334, 130, 50], pin: [170, 350], draw: s => `${line(Array.from({ length: 13 }, (_, i) => `M${64 - Math.round(Math.sin(i / 12 * 3.14) * 12)} ${364 + i * 4}l-9 ${i - 6 >> 1}M${296 + Math.round(Math.sin(i / 12 * 3.14) * 12)} ${364 + i * 4}l9 ${i - 6 >> 1}`).join(''), E, 1.6)}
     <ellipse cx="180" cy="388" rx="126" ry="42" fill="${L}"/><ellipse cx="180" cy="388" rx="120" ry="38.5" fill="none" stroke="${E}" stroke-width="2.6"/><ellipse cx="180" cy="388" rx="98" ry="27" fill="${T}"/>${s.startsWith('wet') ? line('M92 372q14-8 30-9M238 366q22 3 32 12M96 408q16 8 34 10M226 414q20-1 34-9M150 418h22', B, 2.2) : ''}
     ${Array.from({ length: 20 }, (_, i) => { const a = i / 20 * 6.283, x = (180 + 108 * Math.cos(a)).toFixed(1), y = (388 + 32 * Math.sin(a)).toFixed(1); return `<path d="M${x} ${y}m-6 2q6-10 12 0z" fill="${H}"/>`.replace(/M(\S+) (\S+)m-6 2/, (_, p, q) => `M${p - 6} ${+q + 2}`); }).join('')}` +
     (s.endsWith('mud') ? boot(136, 360) + boot(162, 352) + boot(190, 360) + boot(216, 353) : '') },
  // In the victim's outflung hand.
  hankie: { hit: [146, 366, 66, 48], draw: s => `<g transform="translate(${s === 'none' ? '-90 -3' : '-100 -12'})">${s === 'none' ? `<g transform="translate(-124 -196) scale(1.5)"><path d="M249 386h7l9-5 3 3-5 4 10 0 0 4-9 1 8 3-2 4-10-2-1 3-10-1z" fill="${E}"/>${line('M263 389l-5 1M264 394l-6 0', K, 1)}</g>` : `<path d="M260 398l12-4 12-9 6 9 11 10-8 8-1 11-14-4-12 5 1-13z" fill="${E}"/>${shade('M290 394l11 10-8 8-1 11-14-4q14-6 12-25z')}${line('M264 400l14-7M268 420l9-3', K, 1)}<text x="280" y="412" text-anchor="middle" class="ink">${s === 'vl' ? 'V.L.' : 'O.P.'}</text>`}</g>` },
  trophy: { hit: [12, 368, 60, 62], sill: [30, 180, 48, 50], draw: s => {
    const cup = `<path d="M26 374h34l-2 4q1 22-11 27l1 8 9 4v8H29v-8l9-4 1-8q-12-5-11-27z" fill="${E}"/>${shade('M46 374h14l-2 4q1 22-11 27l1 8 9 4v8H46z')}${line('M28 381q-14-1-10 9 3 8 14 7M58 381q14-1 10 9-3 8-14 7', E, 3)}<circle cx="43" cy="389" r="7" fill="${K}"/>${line('M43 384v10M38 387l10 4M38 391l10-4', E, 1.2)}${line('M31 420h24M38 408h10', K, 1.2)}` +
      (s.includes('burnt') ? `<path d="M30 374l6 9-4 6 7 9-3 7 9 6-2-9 5-7-7-6 4-8-6-7z" fill="${K}"/>${line('M34 366q-5-6 0-11M46 364q-5-7 1-13M56 367q-4-5 1-10', B, 2)}` : s.includes('cream') ? `<path d="M29 379q3-5 8-3l6 1q0 6-5 7l-1 7q-4 2-4-5-5-1-4-7z" fill="${R}"/>` : `<path d="M67 362l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="${E}"/>`);
    return (s.startsWith('sill') ? `<g transform="translate(18 -114) scale(.8)">${cup}</g>` : cup) +
      (s.endsWith('curtain') ? `<path d="M96 158q7-6 11 1 3 9-3 13l-1 12q-5 2-4-9-7-7-3-17z" fill="${R}"/>` : '');
  } },
  candle: { hit: [82, 226, 52, 74], draw: s => {
    const h = 34 - s.slice(3) * 9, y = 290 - h;
    return (s.startsWith('lit') ? `<circle cx="108" cy="${y - 8}" r="30" fill="${P}" opacity=".13"/><path class="flame" d="M108 ${y - 19}q8 9 5 15-5 5-10 0-3-6 5-15z" fill="#ff9a1f"/>` : line(`M108 ${y - 4}q-6-6 0-11t0-11`, B, 1.8)) +
      `${line(`M108 ${y}v-5`, H, 2)}<path d="M102 ${y}q6 3 12 0v${h}h-12z" fill="${E}"/>${shade(`M109 ${y + 1}l5-1v${h}h-5z`)}<path d="M101 ${y}q4 0 4 8-3 4-5-1z" fill="${E}"/><path d="M90 288h36l-5 8H95z" fill="${E}"/>${line('M95 291h26', K, 1.2)}<circle cx="129" cy="288" r="4" fill="none" stroke="${E}" stroke-width="2.4"/>`;
  } },
  parrot: { hit: [186, 208, 104, 80], pin: [226, 262], draw: s => s.startsWith('hall') ? `<path d="M206 283h40l4 5h-48zM224 272h4v12h-4z" fill="${E}"/><path d="M206 270h40v4h-40z" fill="${E}"/>${line('M214 281q4-5 9-3M236 282q3-4 8-2', E, 1.6)}` : `<path d="M206 283h40l4 5h-48zM224 272h4v12h-4z" fill="${E}"/><path d="M206 270h40v4h-40z" fill="${E}"/>
     <path d="M219 244q1-11 13-10 11 2 9 15 1 14-8 23l-7 15-5-1 3-15q-8-10-5-27z" fill="${E}"/><path d="M238 240q9 1 7 10-3 1-7-4z" fill="${R}"/>${shade('M221 250q8 6 6 22l-3 0q-7-9-3-22z')}${line('M223 254q5 6 3 14M222 235l-5-6M226 233l-2-8M230 232l1-7', E, 2)}${line('M224 253q5 7 3 15M229 252q3 8 1 16', K, 1.3)}<circle cx="234" cy="242" r="2" fill="${K}"/>
     <path d="M${250 - 4} 238l8-12h${s.length * 6.4 + 12}v-17h-${s.length * 6.4 + 20}v20z" fill="${E}"/><text x="${246 + (s.length * 6.4 + 20) / 2}" y="222" text-anchor="middle" class="ink">${s}</text>` },
};
// Light catching an item: shown on things that have been changed but can still be used.
const glint = {
  tube: () => 'M163 122v22', porthole: () => 'M18 176q5-14 16-20', cabin: () => 'M268 160v40',
  trunk: s => s === 'left' ? 'M12 320l14-2' : 'M272 320l14-2',
  penguin: s => s === 'home' ? '' : `M${aukX[s] - 15} 376q-1 8 0 14`,
  telescope: s => ({ shelf: 'M106 223l18 2', ledge: 'M14 223l18 2', left: 'M18 413l18 2', right: 'M280 413l18 2' })[s.split('-')[0]] || '',
  pearls: () => '',
  spotlight: s => s === 'rope' ? 'M34 268l14-14' : 'M28 252l14 7',
  trap: s => s === 'open' ? 'M110 326l5 30' : 'M116 320h50',
  rope: () => 'M224 123h50',
  body: s => ({ stage: 'M119 312q-5-5 1-9', below: 'M119 427q-5-5 1-9', up: 'M150 247q-5-5 1-9' })[s.split('-')[1]],
  chandelier: s => `M112 ${ropeTo[s] + 32}q14 7 28 9`,
  fan: s => s === 'flat' ? '' : 'M74 294q6-6 12-7',
  door: s => s === 'open' ? 'M21 142v50' : 'M21 136v60',
  stove: () => 'M245 242v40M242 230h26',
  flour: s => s.startsWith('bag') ? 'M150 236q-3 14 0 28' : 'M62 376q12-12 40-16M298 402q-14 14-44 19',
  salmon: s => s.startsWith('stove') ? 'M266 205q8-5 16-4' : 'M19 410q8-5 16-4',
  cat: s => s === 'stove' ? 'M303 384q-1-14 5-22' : 'M130 330l4 12',
  window: s => 'M24 221v-60q1-24 24-29' + (s === 'open' ? 'M9 157v66M97 163v56' : ''),
  clock: () => 'M131 169q-7-22 14-35',
  ledger: s => s === 'shelf' ? 'M295 165v19' : 'M252 272q8-5 17-1',
  glasses: s => (s === 'two' ? [17, 43] : [30]).map(x => `M${x + 4} 264q0 9 4 13`).join(''),
  ashtray: () => 'M91 287l4 6',
  phone: () => 'M203 259q1-9 13-10M206 284q0-5 6-8',
  diary: () => 'M306 283l5-22',
  rug: () => 'M66 374q20-20 72-26M294 402q-20 18-68 25',
  hankie: s => s === 'none' ? '' : 'M164 390l12-5',
  trophy: s => s.startsWith('sill') ? 'M43 189q0 11 5 17' : 'M31 379q0 13 6 21',
  candle: s => { const h = 34 - s.slice(3) * 9; return `M105 ${293 - h}v${h - 5}M95 290h9`; },
  parrot: s => s.startsWith('hall') ? 'M210 272h12' : 'M222 249q-2 10 4 18',
};
const memo = new Map();
export const objects = Object.fromEntries(Object.entries(drawn).map(([id, o]) => [id, { ...o, draw: s => {
  const k = id + s;
  if (!memo.has(k)) memo.set(k, cut(o.draw(s) + `<g class="glint">${line(glint[id](s) || 'M0 0h0', P, 3)}</g>`));
  return memo.get(k);
} }]));

// How the furniture looks in jobs where it is not evidence. Anything missing is not drawn.
// Drawing order: under the body, then over it.
export const rooms = {
  study: { backdrop: study, under: ['rug'], over: ['window', 'clock', 'ledger', 'glasses', 'ashtray', 'phone', 'diary', 'hankie', 'trophy', 'candle', 'parrot'] },
  theatre: { backdrop: theatre, corpse: false, under: [], over: ['trap', 'spotlight', 'fan', 'rope', 'body', 'chandelier'] },
  ship: { backdrop: ship, corpse: 'translate(84 304) scale(.92)', under: ['porthole', 'tube', 'cabin'], over: ['trunk', 'penguin', 'telescope', 'pearls'] },
  kitchen: { backdrop: kitchen, under: ['door', 'stove', 'flour'], over: ['salmon', 'cat'] },
};
export const idle = { porthole: 'shut', tube: 'none', cabin: 'shut', spotlight: 'stage', trap: 'shut', rope: 'tied-free-up', chandelier: 'up', door: 'shut', stove: 'cold', flour: 'bag', salmon: 'floor-frozen', window: 'shut', clock: 't840', ledger: 'shelf', glasses: 'clean', ashtray: 'empty', phone: 'intact', diary: 'blank', rug: 'clean' };

// Tonight's Pell: flat on the back, feet in the air, face to the audience.
// Drawn from the left foot of the picture (0, 0) along the floor. Hair is drawn upright.
const hair = {
  Algernon: `<path d="M-13-3q-3-16 13-17 16 1 13 17-3-8-8-10-9 4-18 10z" fill="${H}"/><path d="M0 7q-6-4-10 1-4 3-8-2 1 9 11 6l7-3 7 3q10 3 11-6-4 5-8 2-4-5-10-1z" fill="${K}"/>${line('M-6-16q6-3 12 1', K, 1.2)}`,
  Beatrix: `<path d="M-14 8q-6-28 14-28t14 28q-3-3-4-15-10-1-20 0-1 12-4 15z" fill="${K}"/><path d="M-14-9q14-7 28 0v4q-14-7-28 0z" fill="${B}"/><path d="M8-10q10-14 16-8 2 6-14 11z" fill="${B}"/>${line('M-8-15q8-4 16 0', H, 1.2)}`,
  Cornelia: `<path d="M-15-5q-1-18 15-18t15 18q-15-7-30 0z" fill="${B}"/><path d="M-15-6q15-8 30 0v4q-15-7-30 0z" fill="${H}"/>${line('M-7-10q0-7 4-11M7-10q0-7-4-11', H, 1.2)}<path d="M-13 0q-5 4-1 9 5-2 3-8zM13 0q5 4 1 9-5-2-3-8z" fill="${K}"/>`,
  Ambrose: `<path d="M-13-4q-2-9 4-13-2 8 0 13zM13-4q2-9-4-13 2 8 0 13zM-8 6q4-4 8-1 4-3 8 1 3 0 3-2 0 7-7 6l-4-2-4 2q-7 1-7-6 1 2 3 2z" fill="${K}"/>`,
  Cordelia: `<path d="M-14 6q-5-26 14-26t14 26q-3-12-8-15-12 4-14 0-5 5-6 15z" fill="${K}"/><circle cx="0" cy="-23" r="7" fill="${K}"/>${line('M-9-12q8-6 18-2M-4-26q4-3 8 0', H, 1.2)}`,
  Rupert: `<path d="M-13-2q-5-18 9-19 16-4 18 8 1 6-2 11-1-8-6-10-9 3-15-1-3 4-4 11z" fill="${K}"/>${line('M-9-15q9-6 18-1M-7-11q7-4 14-1', H, 1.2)}`,
  Septimus: `<path d="M-13-6q0-17 13-17t13 17q-13-5-26 0z" fill="${H}"/><path d="M4-20q12-9 20 4-9-3-12 4z" fill="${H}"/><circle cx="24" cy="-14" r="4" fill="${K}"/><path d="M-13-7q13-6 26 0v3q-13-5-26 0z" fill="${K}"/><path d="M-8 6q4-4 8-1 4-3 8 1-1 6-8 4-7 2-8-4z" fill="${K}"/>`,
  Barnaby: `<path d="M-13-4q-2-9 4-13-2 8 0 13zM13-4q2-9-4-13 2 8 0 13zM-12 4q6 3 12 2 6 1 12-2 0 15-12 16Q-12 19-12 4z" fill="${K}"/>`,
  Hubert: `<path d="M-11-10l-2-12q-7-8 3-12 3-8 10-5 9-3 11 5 9 4 2 12l-2 12q-11-4-22 0z" fill="${H}"/><path d="M-8 6q4-4 8-1 4-3 8 1-1 6-8 4-7 2-8-4z" fill="${K}"/>`,
  Winifred: `<path d="M-14 4q-5-24 14-24t14 24q-4-10-9-13-10 4-14 1-4 4-5 12z" fill="${K}"/><circle cx="-13" cy="-15" r="6" fill="${K}"/><circle cx="13" cy="-15" r="6" fill="${K}"/>${line('M-8-15q8-5 16 0M-16-17q3-2 6 0M10-17q3-2 6 0', H, 1.2)}`,
  Clementine: `${[[-13, 2], [-13, -8], [-7, -16], [2, -19], [10, -14], [14, -5], [14, 4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${K}"/>`).join('')}${line('M-10-10q2-4 6-3M0-21q3-2 6 0M9-6q3-2 6 1', H, 1.2)}`,
  Florence: `<path d="M-15 8q-5-30 15-30t15 30q-4-3-5-14-4-5-6-5-7 5-13 1-4 6-6 18z" fill="${K}"/><path d="M-11-17l4-10 5 6 3-9 4 9 5-5 2 10q-11-5-23-1z" fill="${B}"/>${line('M-10-9q3-7 9-9M4-18q6 2 7 9', H, 1.2)}`,
  Octavia: `<path d="M-14 12q-8-32 14-32t14 32q-4-8-4-17-9 0-14-8-3 7-7 9 0 10-3 16z" fill="${K}"/><ellipse cx="0" cy="-27" rx="13" ry="3.6" fill="none" stroke="${B}" stroke-width="2.4"/>${line('M-10-10q3-8 9-9M3-19q7 3 8 11', H, 1.2)}`,
  Rosalind: `<path d="M-13-1q-3-20 13-20t13 20q-5-9-13-10-8 1-13 10z" fill="${K}"/><path d="M-12-14q-8-10-3-17 7 3 9 13zM12-14q8-10 3-17-7 3-9 13z" fill="${B}"/>${line('M-9-12q9-7 18 0', H, 1.2)}`,
};
const ladies = ['Beatrix', 'Cornelia', 'Cordelia', 'Winifred', 'Clementine', 'Florence', 'Octavia', 'Rosalind'];
const corpse = who => {
  const dress = ladies.includes(who);
  return (dress
    ? `<path d="M132-11h26v4h-26zM130-6h28v4h-28z" fill="${B}"/><path d="M155-1q-1-13 1-24 4-5 7 1 0 8-2 13l4 2v3l-4 1v4zM166-1q-1-13 1-24 4-5 7 1 0 8-2 13l4 2v3l-4 1v4z" fill="${K}"/>
      <path d="M36 0q-3-20 14-26 13-4 25 3 8-4 18-2 26 3 42 14l5 11z" fill="${K}"/><path d="M128-15l8 4 5 11h-6z" fill="${H}"/>${line('M76-23q-5 10-1 21M92-20q16 5 26 17M88-10q10 3 16 8M104-19q12 4 20 11M42-15q4-6 10-7', H, 1.3)}`
    : `<path d="M94-15q30-2 60 0v15H94z" fill="${K}"/><path d="M151 0v-20q-1-9 5-10 7 0 7 9v21zM165 0v-20q-1-9 5-10 7 0 7 9v21z" fill="${K}"/>${line('M100-7h48M153-3h8M167-3h8M156-24q2-2 4 0M170-24q2-2 4 0', H, 1.3)}
      <path d="M36 0q-3-20 13-26 26-9 43 4 9 7 9 22z" fill="${K}"/><path d="M46-22l5 7 6-9 1 11-7 2-8-5z" fill="${H}"/>${line('M92-21q-4 11 0 20M64-28q7 2 8 9M42-13q2-5 6-7', H, 1.3)}<circle cx="78" cy="-22" r="1.6" fill="${H}"/><circle cx="86" cy="-20" r="1.6" fill="${H}"/>`) +
    `${line('M47-17q-3 9 4 12 9 4 17-2l12-9M56-19q2 7 0 9 4 1 8-3l8-6', H, 1.3)}<path d="M73-20q5-6 11-6l8 3q2 3-1 5l-9 3-5 1z" fill="${B}"/>${line('M84-22l6 1M83-19l6 0', K, 1)}` +
    `<g transform="translate(20 -14) rotate(-82) scale(1.08)"><path d="M-6 8H6v14H-6z" fill="${H}"/><circle cx="-13" cy="1" r="3" fill="${H}"/><circle cx="13" cy="1" r="3" fill="${B}"/><path d="M-13-4q0-14 13-14t13 14q0 19-13 20-13-1-13-20z" fill="${B}"/><path d="M0-18q-13 0-13 14 0 19 13 20-6-16 0-34z" fill="${H}"/>${line('M-9-1q3 3 7 0M3-1q3 3 7 0M1 1l2 5-4 1M-4 11q4-3 8 0', K, 1.5)}${line('M-10-7q4-3 8 0M3-7q4-3 8 0', K, 2)}${hair[who]}</g>`;
};
// The painted cloud that every leading lady flies on.
const puffs = `<path d="M8-4q-16-4-10-17 4-9 13-7-2-17 14-20 12-1 16 9 6-17 23-16 15 1 18 15 9-10 21-5 10 5 8 15 13-4 19 5 5 11-6 20z" fill="${E}"/>${line('M20-37q7-7 13 1M56-48q9-7 16 2M92-41q8-4 13 3', K, 1.4)}`;
const cloud = `<path d="M8 0q-16-2-11-13 4-8 14-6 5-7 14-3 10-7 20-1 11-7 21 0 11-6 20 1 11-5 19 2 13-3 17 6 3 13-12 14z" fill="${E}"/>${line('M9-7q-3-6 4-7 6 1 4 6-3 2-5 0M107-6q-3-6 4-7 6 1 4 6-3 2-5 0M38-8q7-6 14 0M66-8q7-6 14 0', K, 1.4)}`;
const bodies = {};
export const victim = (name, at = 'translate(92 411)') => bodies[name + at] ||= `<g pointer-events="none" transform="${at}">${cut(corpse(name))}</g>`;
export const hit = (id, s) => typeof objects[id].hit === 'function' ? objects[id].hit(s) : objects[id].sill && s.startsWith('sill') ? objects[id].sill : objects[id].hit;
export const pin = (id, s) => id === 'ledger' && s !== 'shelf' ? [272, 278] : objects[id].pin || [hit(id, s)[0] + hit(id, s)[2] / 2, hit(id, s)[1] + hit(id, s)[3] / 2];


// The cat crossing the kitchen: seen from the side, feet at 0 0, facing right.
const strider = cut(`<path d="M-20-22q18-6 34 0 5 6 0 12h-32q-8-6-2-12z" fill="${E}"/><path d="M12-26l1-11 7 5h5l6-5 0 11q0 9-9 10-9-1-10-10z" fill="${E}"/>${line('M-20-19q-12-2-10-18', E, 3.6)}${line('M19-26l3 1M26-26l3 1M22-21h3', K, 1.4)}`) +
  ['-15', '-9', '6', '12'].map((x, i) => `<g class="leg${i % 2 ? ' odd' : ''}">${line(`M${x}-12L${x} 0`, E, 4)}</g>`).join('');
export const walker = to => `<g class="walker to-${to}" pointer-events="none"><g transform="scale(${to === "out" ? -1.35 : 1.35} 1.35)">${strider}</g></g>`;
export const puff = `<g class="puff" pointer-events="none">${[[150, 300], [120, 330], [180, 340], [230, 350], [100, 366], [262, 372]].map(([x, y], i) => `<circle style="--i:${i}" cx="${x}" cy="${y}" r="17" fill="${P}"/>`).join('')}</g>`;

export const wave = `<g class="wave" pointer-events="none">${cut(`<path d="M44 176q34-22 62 6 26 30 20 82 34 40 78 70 40 30 60 104H-20V230q20-40 64-54z" fill="${H}"/><path d="M44 196q26-12 44 12 16 26 12 74 26 50 74 82 26 24 34 74H-20V260q24-46 64-64z" fill="${L}"/>${line('M20 250q26-22 46 2M30 300q30-20 54 8M20 350q40-24 84 12M50 396q40-18 90 14', B, 2.4)}`)}${[[120, 170], [146, 214], [170, 262], [214, 300], [90, 150]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + i % 3 * 2}" fill="${B}"/>`).join('')}</g>`;

// Paper puppets on sticks, for Crumb to tell her story with.
const card = inner => `<g class="hop">${cut(`<path d="M-2 20h4v44h-4z" fill="${S}"/><path d="M-26 26v-44q2-10 12-12h28q10 2 12 12v44z" fill="${L}" stroke="${P}" stroke-width="3"/>`)}${inner}</g>`;
export const puppet = id => card(id === 'crumb' ? crumb.replace('class="crumb"', 'x="-23" y="-26" width="46" height="51"') : `<svg x="-23" y="-30" width="44" height="56" viewBox="-2 3 70 89">${cut(bust[id])}</svg>`);
export const bars = x => `<g class="bars">${cut([0, 13, 26, 39, 52].map(b => `<path d="M${x + b} 18h4v76h-4z" fill="${K}"/>`).join('') + `<path d="M${x - 3} 27h62v5h-62zM${x - 3} 81h62v5h-62z" fill="${K}"/>`)}</g>`;
