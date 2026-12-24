// Paper cutouts. Each function returns SVG for one object in one state.
const cut = d => `<g class="sh" transform="translate(2.5 3.5)">${d}</g>${d}`;
const P = '#fff0d4', O = '#ff8a1f', M = '#8ed6c2', K = '#2c0f26', W = '#8c4a2f';

export const backdrop = `
  <rect width="360" height="440" fill="#5b2348"/>
  ${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 30 + 10}" y="98" width="10" height="230" fill="#662a51"/>`).join('')}
  <rect width="360" height="98" fill="#b9793f"/><rect y="94" width="360" height="5" fill="${W}"/>
  <rect y="322" width="360" height="118" fill="#3d1631"/><rect y="316" width="360" height="9" fill="#7b3560"/>
  ${cut(`<path d="M12 296h122v10h-8v44h-8v-44H30v44h-8v-44h-10z" fill="${W}"/>`)}
  ${cut(`<path d="M196 278h154v14h-6v76h-46v-60h-50v60h-46v-76h-6z" fill="${W}"/>`)}
  <circle cx="321" cy="326" r="3" fill="${O}"/><circle cx="225" cy="326" r="3" fill="${O}"/>
  ${cut(`<rect x="222" y="196" width="122" height="8" fill="${W}"/>`)}
  ${['#8ed6c2', O, '#e8303a', P].map((c, i) => `<rect x="${230 + i * 12}" y="${158 + i % 2 * 6}" width="10" height="${38 - i % 2 * 6}" fill="${c}"/>`).join('')}`;

const face = {
  victor: `<path d="M8 16q12-14 24 0l-1 5H9z" fill="${K}"/><path d="M12 32q8-6 16 0q-8 4-16 0" fill="${K}"/>`,
  odette: `<path d="M7 38V20q13-20 26 0v18l-6-2V21H13v15z" fill="#e8303a"/><path d="M16 33q4 4 8 0z" fill="#7d1f55"/>`,
  bram: `<path d="M4 17h32l-7-3q-9-12-18 0z" fill="#d9a441"/><path d="M10 28q10 5 20 0v8q-10 9-20 0z" fill="#a4512a"/>`,
};
export const portrait = (s, x, struck) => cut(`<rect x="${x}" y="9" width="108" height="78" fill="${P}"/>`) + `
  <g transform="translate(${x + 4} 14)"><ellipse cx="20" cy="26" rx="12" ry="14" fill="#f2b48a"/>${face[s.id]}
  <circle cx="16" cy="25" r="1.7" fill="${K}"/><circle cx="25" cy="25" r="1.7" fill="${K}"/></g>
  <text class="name" x="${x + 46}" y="34">${s.name}</text><text class="tag" x="${x + 8}" y="69">${s.tag}</text>
  <circle cx="${x + 96}" cy="14" r="4.5" fill="#e8303a"/>
  ${struck ? `<path d="M${x + 8} 78L${x + 100} 18" stroke="#e8303a" stroke-width="5"/>` : ''}`;

const glass = (x, lip) => `<path d="M${x} 262h16l-3 16q-5 5-10 0z" fill="${M}"/><path d="M${x + 7} 280h2v13h5v3h-12v-3h5z" fill="${M}"/>
  <path d="M${x + 2} 269h12l-2 8q-4 4-8 0z" fill="${O}"/>${lip ? `<path d="M${x + 1} 262q5 7 9 0z" fill="#b01c6b"/>` : ''}`;
const boot = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="5" ry="9" fill="#9a6232"/><ellipse cy="14" rx="4" ry="4" fill="#9a6232"/></g>`;
const shards = (x, y) => `<path d="M${x} ${y}l9-7 3 10zM${x + 17} ${y + 2}l5-10 6 9zM${x + 34} ${y - 1}l11-5-2 9z" fill="${M}"/>`;
const hands = { t840: [250, 240], t915: [277, 90], t945: [292, 270], ticking: [280, 200] };

// hit: tappable box [x, y, w, h]. pin: where red string attaches.
export const objects = {
  window: { hit: [12, 112, 84, 126], draw: s => cut(`<rect x="18" y="118" width="72" height="106" fill="${P}"/>`) +
    `<rect x="24" y="124" width="60" height="94" fill="#1d2a5c"/><circle cx="68" cy="142" r="9" fill="${P}"/>
     <path d="M24 218v-20q14-14 26-2t34-6v28z" fill="#17513f"/><path d="M52 124h4v94h-4zM24 169h60v4H24z" fill="${P}"/>` +
    (s !== 'shut' ? `<path d="M57 174l8 6 12-4-4 14 8 10-14 1-6 12-3-14z" fill="${K}"/>` : '') +
    (s === 'outside' ? shards(26, 236) : s === 'inside' ? shards(30, 212) : '') },
  clock: { hit: [118, 124, 74, 74], draw: s => cut(`<circle cx="155" cy="161" r="30" fill="${O}"/>`) + `<circle cx="155" cy="161" r="23" fill="${P}"/>
     <path d="M155 163V148" stroke="${K}" stroke-width="4" transform="rotate(${hands[s][0]} 155 161)"/><path d="M155 163V142" stroke="${K}" stroke-width="2.5" transform="rotate(${hands[s][1]} 155 161)"/>
     <path d="M170 176q14-5 16 8 2 14-3 12t-4-10-9-2z" fill="#d9540b"/>` +
     (s === 'ticking' ? `<path d="M118 150q-6 11 0 22M192 150q6 11 0 22" stroke="${P}" stroke-width="3" fill="none"/>` : '') },
  ledger: { hit: [284, 146, 62, 62], draw: s => s === 'shelf' ? cut(`<rect x="292" y="152" width="20" height="44" fill="${M}"/>`) + `<rect x="292" y="160" width="20" height="4" fill="${K}"/>`
     : (s === 'desk' ? `<rect x="291" y="153" width="22" height="42" fill="none" stroke="${P}" stroke-dasharray="3 3" stroke-width="1.5"/>` : '') +
       cut(`<path d="M252 268q10-6 20 0 10-6 20 0v14q-10-6-20 0-10-6-20 0z" fill="${P}"/>`) + `<path d="M256 272h12M256 276h9M276 272h12" stroke="#e8303a" stroke-width="1.5"/>` },
  glasses: { hit: [12, 250, 58, 52], draw: s => cut(glass(s === 'two' ? 18 : 30, s === 'lipstick')) + (s === 'two' ? cut(glass(44)) : '') },
  ashtray: { hit: [80, 252, 56, 50], draw: s => (s === 'cigar' ? cut(`<path d="M100 284l22-13 4 6-20 12z" fill="#7a3d1c"/>`) + `<path d="M122 271l4 6 3-2-4-6z" fill="${O}"/><path d="M128 266q-6-6 0-11" stroke="${P}" stroke-width="2" fill="none"/>` : '') +
     cut(`<path d="M88 284h40l-6 11H94z" fill="${M}"/>`) },
  phone: { hit: [196, 238, 52, 50], draw: s => cut(`<path d="M204 280q2-20 18-20t18 20z" fill="#e8303a"/><path d="M200 262q-2-14 22-14t22 14l-9 2-3-7h-20l-3 7z" fill="#e8303a"/>`) + `<circle cx="222" cy="270" r="6" fill="${P}"/>` +
     (s === 'intact' ? `<path d="M204 279q-14 10-4 34" stroke="#e8303a" stroke-width="3" fill="none"/>` : `<path d="M204 279q-12 5-9 13M190 306l8 10" stroke="#e8303a" stroke-width="3" fill="none"/>
       <g transform="translate(208 304) ${s === 'left' ? 'scale(-1 1)' : ''}"><path d="M-6 10L10-6M-6-4L10 10" stroke="${P}" stroke-width="3"/><circle cx="-9" cy="12" r="4" fill="none" stroke="${s === 'left' ? M : O}" stroke-width="3"/><circle cx="-9" cy="-5" r="4" fill="none" stroke="${s === 'left' ? M : O}" stroke-width="3"/></g>`) },
  diary: { hit: [298, 238, 52, 50], draw: s => cut(`<path d="M304 280l5-22h32l5 22z" fill="${P}"/>`) + `<path d="M310 264h28" stroke="${O}" stroke-width="4"/>` + (s === 'victor' ? `<text x="325" y="278" text-anchor="middle" class="tag">V. 9!</text>` : '') },
  rug: { hit: [112, 334, 130, 56], pin: [170, 346], draw: s => cut(`<ellipse cx="180" cy="386" rx="122" ry="42" fill="#e0673a"/>`) + `<ellipse cx="180" cy="386" rx="108" ry="34" fill="none" stroke="${P}" stroke-width="3"/>` +
     (s === 'mud' ? boot(128, 362, 70) + boot(152, 352, 80) + boot(184, 356, 95) + boot(214, 354, 80) : '') },
  hankie: { hit: [246, 382, 62, 50], draw: s => (s === 'vl' ? cut(`<path d="M262 398l26-10 10 20-14 16-20-6z" fill="${P}"/>`) + `<text x="279" y="411" text-anchor="middle" class="name" style="font-size:13px">V.L.</text>` : '') },
  trophy: { hit: [18, 368, 58, 62], draw: s => cut(`<path d="M34 376h26q0 24-10 28v8h9v8H35v-8h9v-8q-10-4-10-28z" fill="#ffc53d"/>`) + `<circle cx="47" cy="388" r="6" fill="${O}"/>` +
     (s === 'cream' ? `<path d="M36 379q8-5 10 3t-7 9z" fill="#fff"/>` : `<path d="M64 372l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff"/>`) },
};
// The late Ambrose, drawn on top of the rug.
export const victim = `<g pointer-events="none">${cut(`<path d="M112 396q10-16 34-12h52l58 8q8 4 2 9l-50 2 20 12-4 7-34-10h-44q-26 4-34-16z" fill="${M}"/><circle cx="106" cy="396" r="15" fill="#f2b48a"/>`)}
  <path d="M98 392l6 6m0-6l-6 6M108 392l6 6m0-6l-6 6" stroke="${K}" stroke-width="2"/><path d="M92 388q2-16 18-10-8 2-10 12z" fill="${O}"/><circle cx="257" cy="396" r="6" fill="#f2b48a"/></g>`;
export const pin = (id, s) => id === 'ledger' && s !== 'shelf' ? [272, 274] : objects[id].pin || [objects[id].hit[0] + objects[id].hit[2] / 2, objects[id].hit[1] + objects[id].hit[3] / 2];
