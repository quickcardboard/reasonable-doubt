// The study, as a linoprint. One colour rule:
//   teal = the room, cream = evidence you can change (nothing else in the room is cream), marmalade = tampered with, red = Crumb.
// Evidence is drawn in currentColor; style.css turns it marmalade once touched.
import { cut, gouges } from './lino.js';

const E = 'currentColor', K = '#071f22', D = '#0b3133', T = '#0f4a4b', L = '#1f6d69', H = '#5fa396', P = '#fff1d8', S = '#d9b48c', R = '#ff5340';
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
export const backdrop = `<path d="M-900-900h2160v1206H-900z" fill="${T}"/><path d="M-900 303h2160v30H-900z" fill="${D}"/><path d="M-900 331h2160v107H-900z" fill="${K}"/><path d="M-900 437h2160v20H-900z" fill="${P}"/>` + cut(`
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

// The torn top edge of the notebook the panel is written on.
export const tear = cut(`<path d="M-5 437q40-4 80-1t90 0 90-1 110 1v12H-5z" fill="${P}"/>`);

const bust = {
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
export const portrait = (s, x, part, cleared) => `<g opacity="${cleared ? .4 : 1}">${cut(`<path d="M${x} 92V34q0-9 8-10 2-12 14-14h64q12 2 14 14 8 1 8 10v58z" fill="${L}"/>`)}
  ${gouges(x + 8, 14, 92, 72, { count: 22, len: 18, fill: T, angle: -28 })}
  <svg x="${x - 5}" y="3" width="70" height="89" viewBox="-2 3 70 89">${cut(bust[s.id])}</svg>
  <text class="name" x="${x + 81}" y="46" text-anchor="middle">${s.name}</text><text class="tag" x="${x + 81}" y="61" text-anchor="middle">${part}</text></g>
  ${cleared ? `<g transform="rotate(-9 ${x + 54} 50)">${cut(`<rect x="${x + 10}" y="36" width="88" height="27" fill="${R}"/>`)}<text class="stamp" x="${x + 54}" y="55" text-anchor="middle">Cleared</text></g>` : ''}`;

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

// hit: tappable box [x, y, w, h]. pin: where red string attaches.
const drawn = {
  window: { hit: [12, 112, 84, 126], draw: s => `<path d="M20 228V160q0-31 34-32 34 1 34 32v68z" fill="${E}"/><path d="M26 220v-60q1-25 28-26 27 1 28 26v60z" fill="${K}"/>
     <circle cx="67" cy="156" r="11" fill="#9cc7b8"/><path d="M63 148q-7 10 3 18-13-2-10-12 2-5 7-6z" fill="${H}"/>${line('M30 152h16M34 157h8M28 205q8-13 15-3 9-17 20 1 8-9 17 2', H, 1.4)}
     <path d="M52 132h4v90h-4zM24 177h60v5H24z" fill="${E}"/><path d="M15 226h78v7H15z" fill="${E}"/>${shade('M15 230h78v3H15z')}` +
    (s === 'open' ? `<path d="M26 220v-60q1-25 28-26 27 1 28 26v60z" fill="${K}"/><path d="M24 160L6 150v82l18-10zM84 160l18-10v82l-18-10z" fill="${E}"/><path d="M20 169l-10-5v24l10-2zM20 194l-10 2v24l10-6zM88 169l10-5v24l-10-2zM88 194l10 2v24l-10-6z" fill="${D}"/><path d="M58 138l-14 26 10-1-9 25 24-32-11 1 9-19z" fill="${P}"/>${line('M32 160l14 30M40 190l12 28M66 172l14 32M58 200l10 20M96 236l26 44M112 226l30 52M130 232l24 42M78 240l18 36M104 262l22 40M146 262l20 34', '#9cc7b8', 1.8)}` : '') +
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
     <ellipse cx="180" cy="388" rx="126" ry="42" fill="${L}"/><ellipse cx="180" cy="388" rx="120" ry="38.5" fill="none" stroke="${E}" stroke-width="2.6"/><ellipse cx="180" cy="388" rx="98" ry="27" fill="${s.startsWith('wet') ? D : T}"/>${s.startsWith('wet') ? line('M92 372q14-8 30-9M238 366q22 3 32 12M96 408q16 8 34 10M226 414q20-1 34-9M150 418h22', '#9cc7b8', 2.2) : ''}
     ${Array.from({ length: 20 }, (_, i) => { const a = i / 20 * 6.283, x = (180 + 108 * Math.cos(a)).toFixed(1), y = (388 + 32 * Math.sin(a)).toFixed(1); return `<path d="M${x} ${y}m-6 2q6-10 12 0z" fill="${H}"/>`.replace(/M(\S+) (\S+)m-6 2/, (_, p, q) => `M${p - 6} ${+q + 2}`); }).join('')}` +
     (s.endsWith('mud') ? boot(136, 360) + boot(162, 352) + boot(190, 360) + boot(216, 353) : '') },
  hankie: { hit: [246, 376, 66, 54], draw: s => s === 'none' ? `<g transform="translate(-124 -196) scale(1.5)"><path d="M249 386h7l9-5 3 3-5 4 10 0 0 4-9 1 8 3-2 4-10-2-1 3-10-1z" fill="${E}"/>${line('M263 389l-5 1M264 394l-6 0', K, 1)}</g>` : `<path d="M260 398l12-4 12-9 6 9 11 10-8 8-1 11-14-4-12 5 1-13z" fill="${E}"/>${shade('M290 394l11 10-8 8-1 11-14-4q14-6 12-25z')}${line('M264 400l14-7M268 420l9-3', K, 1)}<text x="280" y="412" text-anchor="middle" class="ink">${s === 'vl' ? 'V.L.' : 'O.P.'}</text>` },
  trophy: { hit: [12, 368, 60, 62], sill: [30, 180, 48, 50], draw: s => {
    const cup = `<path d="M26 374h34l-2 4q1 22-11 27l1 8 9 4v8H29v-8l9-4 1-8q-12-5-11-27z" fill="${E}"/>${shade('M46 374h14l-2 4q1 22-11 27l1 8 9 4v8H46z')}${line('M28 381q-14-1-10 9 3 8 14 7M58 381q14-1 10 9-3 8-14 7', E, 3)}<circle cx="43" cy="389" r="7" fill="${K}"/>${line('M43 384v10M38 387l10 4M38 391l10-4', E, 1.2)}${line('M31 420h24M38 408h10', K, 1.2)}` +
      (s.includes('burnt') ? `<path d="M30 374l6 9-4 6 7 9-3 7 9 6-2-9 5-7-7-6 4-8-6-7z" fill="${K}"/>${line('M34 366q-5-6 0-11M46 364q-5-7 1-13M56 367q-4-5 1-10', '#9cc7b8', 2)}` : s.includes('cream') ? `<path d="M29 379q3-5 8-3l6 1q0 6-5 7l-1 7q-4 2-4-5-5-1-4-7z" fill="${R}"/>` : `<path d="M67 362l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="${E}"/>`);
    return (s.startsWith('sill') ? `<g transform="translate(18 -114) scale(.8)">${cup}</g>` : cup) +
      (s.endsWith('curtain') ? `<path d="M96 158q7-6 11 1 3 9-3 13l-1 12q-5 2-4-9-7-7-3-17z" fill="${R}"/>` : '');
  } },
  candle: { hit: [82, 226, 52, 74], draw: s => {
    const h = 34 - s.slice(3) * 9, y = 290 - h;
    return (s.startsWith('lit') ? `<circle cx="108" cy="${y - 8}" r="30" fill="${P}" opacity=".13"/><path d="M108 ${y - 19}q8 9 5 15-5 5-10 0-3-6 5-15z" fill="#ff9a1f"/>` : line(`M108 ${y - 4}q-6-6 0-11t0-11`, '#9cc7b8', 1.8)) +
      `${line(`M108 ${y}v-5`, H, 2)}<path d="M102 ${y}q6 3 12 0v${h}h-12z" fill="${E}"/>${shade(`M109 ${y + 1}l5-1v${h}h-5z`)}<path d="M101 ${y}q4 0 4 8-3 4-5-1z" fill="${E}"/><path d="M90 288h36l-5 8H95z" fill="${E}"/>${line('M95 291h26', K, 1.2)}<circle cx="129" cy="288" r="4" fill="none" stroke="${E}" stroke-width="2.4"/>`;
  } },
  parrot: { hit: [186, 208, 104, 80], pin: [226, 262], draw: s => s.startsWith('hall') ? `<path d="M206 283h40l4 5h-48zM224 272h4v12h-4z" fill="${E}"/><path d="M206 270h40v4h-40z" fill="${E}"/>${line('M214 281q4-5 9-3M236 282q3-4 8-2', E, 1.6)}` : `<path d="M206 283h40l4 5h-48zM224 272h4v12h-4z" fill="${E}"/><path d="M206 270h40v4h-40z" fill="${E}"/>
     <path d="M219 244q1-11 13-10 11 2 9 15 1 14-8 23l-7 15-5-1 3-15q-8-10-5-27z" fill="${E}"/><path d="M238 240q9 1 7 10-3 1-7-4z" fill="${R}"/>${shade('M221 250q8 6 6 22l-3 0q-7-9-3-22z')}${line('M223 254q5 6 3 14M222 235l-5-6M226 233l-2-8M230 232l1-7', E, 2)}${line('M224 253q5 7 3 15M229 252q3 8 1 16', K, 1.3)}<circle cx="234" cy="242" r="2" fill="${K}"/>
     <path d="M${250 - 4} 238l8-12h${s.length * 6.4 + 12}v-17h-${s.length * 6.4 + 20}v20z" fill="${E}"/><text x="${246 + (s.length * 6.4 + 20) / 2}" y="222" text-anchor="middle" class="ink">${s}</text>` },
};
// Light catching an item: shown on things that have been changed but can still be used.
const glint = {
  window: s => 'M24 221v-60q1-24 24-29' + (s === 'open' ? 'M9 157v66M97 163v56' : ''),
  clock: () => 'M131 169q-7-22 14-35',
  ledger: s => s === 'shelf' ? 'M295 165v19' : 'M252 272q8-5 17-1',
  glasses: s => (s === 'two' ? [17, 43] : [30]).map(x => `M${x + 4} 264q0 9 4 13`).join(''),
  ashtray: () => 'M91 287l4 6',
  phone: () => 'M203 259q1-9 13-10M206 284q0-5 6-8',
  diary: () => 'M306 283l5-22',
  rug: () => 'M66 374q20-20 72-26M294 402q-20 18-68 25',
  hankie: s => s === 'none' ? '' : 'M264 402l12-5',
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
export const idle = { window: 'shut', clock: 't840', ledger: 'shelf', glasses: 'clean', ashtray: 'empty', phone: 'intact', diary: 'blank', rug: 'clean' };

// Tonight's Pell, drawn on top of the rug. No two alike, all equally dead.
const hair = {
  Ambrose: `<path d="M84 392q-3-18 16-18 14 0 17 9-9-3-13 2-8-2-11 5-2 6-9 2z" fill="${K}"/><path d="M103 405q6-5 8 0 7 1 9-5 1 10-9 9-8 1-8-4z" fill="${K}"/>`,
  Cordelia: `<circle cx="84" cy="382" r="9" fill="${K}"/><path d="M85 398q-6-22 16-24 15 0 17 11-14-3-20 4-2 9-13 9z" fill="${K}"/>${line('M79 380q5-4 10 0M94 378q8-3 15 0', H, 1.2)}<circle cx="97" cy="411" r="2.5" fill="${H}"/>`,
  Rupert: `<path d="M85 396q-8-13 2-22 6-10 22-8 14 3 9 13-6-5-12 1-9-1-11 7-3 8-10 9z" fill="${K}"/>${line('M92 376q9-8 20-5', H, 1.2)}`,
  Septimus: `<path d="M84 398q-3-20 17-22 16 1 18 14-16-5-22 3-3 6-13 5z" fill="${H}"/><path d="M86 384q-10-10-24-3 10 1 12 9 5 6 12 2z" fill="${H}"/><circle cx="62" cy="383" r="5" fill="${K}"/>${line('M88 392q14-10 30-4', K, 1.3)}<path d="M100 406q6-4 10 0 6-3 9 1-2 9-9 6-8 3-10-7z" fill="${K}"/>`,
  Barnaby: `<path d="M90 384q-7 2-7 12t8 13q-3-13-1-25z" fill="${K}"/><path d="M98 407q8-4 14-2l5-3q8 14-6 19-12 0-13-14z" fill="${K}"/>${line('M104 411l2 7M110 410l1 7', H, 1)}`,
};
const bodies = {};
export const victim = name => bodies[name] ||= `<g pointer-events="none">${cut(`
  <path d="M114 383q22-8 50-3l54 3 34 3q9 5 1 10l-35 2q18 6 28 15l14 1q4 6-3 9l-16 1-41-14h-48q-30 3-38-12z" fill="${K}"/>
  ${line('M120 389q30-6 60-2l66 4M124 398q26 4 54 1M160 384l-6 22M176 385l-5 21M184 403l32 5 24 10', H, 1.3)}<path d="M148 383h9l-6 24h-9z" fill="${H}"/>
  <path d="M249 386h9q8 2 8 7t-9 5l-9-1z" fill="${H}"/>
  <path d="M86 395q0-16 16-16t17 16q-1 17-17 17T86 395z" fill="#9cc7b8"/><path d="M104 379q15 1 15 16-1 17-17 17 8-14 2-33z" fill="${H}"/>
  ${line('M93 392l6 6M99 392l-6 6M106 392l6 6M112 392l-6 6', K, 1.8)}${hair[name]}`)}</g>`;
export const hit = (id, s) => objects[id].sill && s.startsWith('sill') ? objects[id].sill : objects[id].hit;
export const pin = (id, s) => id === 'ledger' && s !== 'shelf' ? [272, 278] : objects[id].pin || [hit(id, s)[0] + hit(id, s)[2] / 2, hit(id, s)[1] + hit(id, s)[3] / 2];

