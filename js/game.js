import level from './levels/marmalade.js';
import { budget, clock, initial, investigate, RULES } from './engine.js';
import { backdrop, objects, pin, portrait, victim } from './art.js';

const $ = id => document.getElementById(id);
const cardX = i => 9 + i * 117;
const suspect = id => level.suspects.find(s => s.id === id);
let state = { mode: 'brief', scene: initial(level), view: null, step: 0 };
let result = null, timer = 0;

const actions = {
  start: () => set({ mode: 'stage', view: null }),
  brief: () => set({ mode: 'brief' }),
  rules: () => set({ view: 'rules' }),
  back: () => set({ view: null }),
  reset: () => set({ mode: 'stage', scene: initial(level), view: null }),
  rework: () => set({ mode: 'stage', view: null }),
  police: () => set({ mode: 'probe', step: 0 }),
  next: () => set(state.step < result.steps.length - 1 ? { step: state.step + 1 } : { mode: 'verdict' }),
  skip: () => set({ mode: 'verdict' }),
  look: id => state.mode === 'stage' && set({ view: 'o:' + id }),
  who: id => state.mode === 'stage' && set({ view: 's:' + id }),
  pick: (obj, opt) => set({ scene: { ...state.scene, [obj]: opt } }),
};

function set(patch) {
  const focus = document.activeElement?.dataset?.do;
  state = { ...state, ...patch };
  render();
  if (focus) document.querySelector(`[data-do="${CSS.escape(focus)}"]`)?.focus({ preventScroll: true });
  if (patch.mode) scrollTo(0, 0);
}

const button = (act, label, cls = '', extra = '') =>
  `<button class="${cls}" data-do="${act}" ${extra}>${label}</button>`;

function drawRoom() {
  const probing = state.mode === 'probe';
  const steps = probing ? result.steps.slice(0, state.step + 1) : state.mode === 'verdict' ? result.steps : [];
  const now = probing ? steps.at(-1) : null;
  const cleared = steps.at(-1)?.cleared || [];
  const live = state.mode === 'stage';
  const thing = id => {
    const { hit: [x, y, w, h], draw } = objects[id];
    const o = level.objects.find(o => o.id === id);
    const cls = state.view === 'o:' + id && live ? 'sel' : now?.at.includes(id) ? 'look' : '';
    return `<g class="obj ${cls}" data-do="look ${id}" ${live ? 'tabindex="0" role="button"' : ''} aria-label="${o.name}">${draw(state.scene[id])}
      <rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>
      ${live && state.scene[id] !== o.options[0].id ? `<circle class="dot" cx="${x + w - 4}" cy="${y + 5}" r="5"/>` : ''}</g>`;
  };
  const strings = steps.flatMap(s => s.at.flatMap(a => (s.clear ? [s.clear] : s.to).map(t => {
    const [x, y] = pin(a, state.scene[a]), tx = cardX(level.suspects.findIndex(p => p.id === t)) + 96;
    return `<path class="string ${s === now ? '' : 'old'}" d="M${x} ${y}Q${(x + tx) / 2 + 12} ${(y + 14) / 2 + 26} ${tx} 14"/>`;
  }))).join('');
  $('room').innerHTML = backdrop +
    level.suspects.map((s, i) => {
      const n = steps.at(-1)?.points[s.id] || 0;
      return `<g class="obj ${state.view === 's:' + s.id && live ? 'sel' : ''}" data-do="who ${s.id}" ${live ? 'tabindex="0" role="button"' : ''} aria-label="${s.full}, ${s.role}">
        ${portrait(s, cardX(i), cleared.includes(s.id))}
        <rect x="${cardX(i) + 8}" y="75" width="92" height="6" fill="#0002"/><rect x="${cardX(i) + 8}" y="75" width="${Math.min(1, n / 9) * 92}" height="6" fill="#e8303a"/>
        <rect class="hit" x="${cardX(i)}" y="9" width="108" height="78"/></g>`;
    }).join('') +
    ['rug'].map(thing).join('') + victim +
    level.objects.filter(o => o.id !== 'rug').map(o => thing(o.id)).join('') +
    `<g pointer-events="none">${strings}</g>`;
}

const meter = n => `<span class="meter" role="img" aria-label="Looks staged: ${n} of ${level.stagedLimit}">Looks staged ${
  Array.from({ length: level.stagedLimit }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;

const endings = {
  victor: r => [r.staged ? 'Victor is arrested' : 'A flawless frame-up',
    `Inspector Crumb leads Victor away. Odette pays ${money(r)} and asks if you do weddings. ${suspect('victor').note}`],
  odette: () => ['Your client is arrested', same()
    ? 'You changed nothing and charged for it. Odette is led away, still humming.'
    : 'Every thread leads back to Odette. A blunder, or a conscience? Either way, there is no fee.'],
  bram: () => ['The gardener is arrested', 'Bram goes quietly, having already prepared a statement about hedges. Wrong man. No fee.'],
  nobody: () => ['Nobody is arrested', `Not enough to go on. Crumb needs a strong case against one person, well ahead of everyone else (${level.proof} points, and ${level.lead} clear of the next suspect). The marmalade is blamed.`],
  staged: () => ['“This room is a play.”', 'Crumb applauds slowly, then has the doors locked. She would like to meet the director.'],
};
const same = () => level.objects.every(o => state.scene[o.id] === o.options[0].id);
const money = r => '£' + (level.fee - r.staged * 1000).toLocaleString('en-GB');

function panel() {
  if (state.mode === 'brief') return `<h2>${level.title}</h2>${level.brief.map(p => `<p>${p}</p>`).join('')}
    ${button('start', 'Enter the study', 'go')}`;

  if (state.mode === 'probe') {
    const s = result.steps[state.step];
    return `<div class="top"><strong>Inspector Crumb</strong>${meter(s.staged)}</div>
      <p class="say">“${s.text}”</p>
      <div class="row">${button('next', state.step < result.steps.length - 1 ? 'Next' : 'Hear the verdict', 'go')}${button('skip', 'Skip', 'x')}</div>`;
  }

  if (state.mode === 'verdict') {
    const [title, text] = endings[result.verdict](result);
    return `<div class="top"><h2>${title}</h2></div><p>${text}</p>${meter(result.staged)}
      ${result.breaker >= 0 ? `<ul class="log"><li class="broke">Where it went wrong: “${result.steps[result.breaker].text}”</li></ul>` : ''}
      <div class="row">${button('rework', result.won ? 'Try another way' : 'Fix the scene', 'go')}${button('reset', 'Start over')}</div>
      <details><summary>Crumb’s full reasoning</summary><ol>${result.steps.map(s =>
        `<li>${s.text}${s.stage ? ` <strong>Staged +${s.stage}</strong>` : ''}</li>`).join('')}</ol></details>`;
  }

  const close = button('back', 'Close', 'x');
  if (state.view === 'rules') return `<div class="top"><h2>How Crumb thinks</h2>${close}</div>
    <ul>${RULES.map(r => `<li>${r[1]}</li>`).join('')}</ul>`;

  const [kind, id] = (state.view || '').split(':');
  if (kind === 's') {
    const s = suspect(id);
    return `<div class="top"><h2>${s.full}</h2>${close}</div><strong>${s.role}. ${s.tag}.</strong>
      <ul>${s.facts.map(f => `<li>${f}</li>`).join('')}</ul><p>${s.note}</p>`;
  }
  if (kind === 'o') {
    const o = level.objects.find(o => o.id === id);
    return `<div class="top"><h2>${o.name}</h2>${close}</div><div class="opts">${o.options.map(p => {
      const b = budget(level, { ...state.scene, [id]: p.id });
      const on = state.scene[id] === p.id;
      const why = b.actions < 0 ? 'No actions left' : b.bag < 0 ? 'Bag is full'
        : !p.cost ? 'Free' : `${p.cost} action${p.cost > 1 ? 's' : ''}${p.bag ? ', 1 bag slot' : ''}`;
      return button(`pick ${id} ${p.id}`, `<span>${p.label}</span><small>${why}</small>`, '', `aria-pressed="${on}" ${!on && (b.actions < 0 || b.bag < 0) ? 'disabled' : ''}`);
    }).join('')}</div>`;
  }
  return `<h2>Frame Victor Lamb</h2>
    <p>Tap anything in the room to tamper with it, and the suspects for their files. The body was found at ${clock(level.foundAt)}. You can undo anything until you call the police.</p>
    <div class="row">${button('police', 'Call the police', 'go')}${button('rules', 'How Crumb thinks')}</div>
    <div class="row">${button('brief', 'Read the brief', 'x')}${same() ? '' : button('reset', 'Reset the room', 'x')}</div>`;
}

function render() {
  clearTimeout(timer);
  if (state.mode === 'probe' || state.mode === 'verdict') result = investigate(level, state.scene);
  const b = budget(level, state.scene);
  $('stats').innerHTML = state.mode === 'stage' ? `<span>${b.actions} actions</span><span>${b.bag} bag slots</span>` : '';
  drawRoom();
  $('panel').innerHTML = panel();
  // The detective keeps talking on their own; Next only hurries them along.
  if (state.mode === 'probe')
    timer = setTimeout(actions.next, 1800 + result.steps[state.step].text.length * 45);
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-do]');
  if (!el || el.disabled) return;
  const [act, ...args] = el.dataset.do.split(' ');
  actions[act](...args);
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('g[data-do]')) {
    e.preventDefault();
    e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
});

// Survive a live reload of the hosted page; does nothing elsewhere.
const hot = window.claude?.hot;
hot?.snapshot?.(() => state);
const boot = data => { if (data?.scene) state = { ...state, ...data }; render(); };
hot?.ready ? hot.ready(boot) : boot(hot?.data);
