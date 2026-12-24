import settings from './levels/index.js';
import { budget, initial, investigate, rulesFor } from './engine.js';
import { about, clock, cost, indirect, items, looks, replay, retell, verbs } from './world.js';
import { bars, crumb, hit, idle, objects, pin, portrait, puff, puppet, rooms, tear, victim, walker, wave } from './art.js';

const $ = id => document.getElementById(id);
const cardX = i => 9 + i * 117;
const part = id => id === level.target ? 'Target' : id === level.client ? 'Client' : 'Bystander';
const suspect = id => level.suspects.find(s => s.id === id);
const levels = settings.flatMap(s => s.jobs);
let level = levels[0];
// scene: chosen options, for jobs that use engine.js.
// moves: everything done so far, for jobs that use world.js.
const fresh = () => ({ scene: level.world ? {} : initial(level), moves: [], view: null, step: 0 });
let state = { mode: 'menu', job: 0, setting: 0, ...fresh() };
const world = () => replay(level, state.moves);
const look = () => level.world ? looks(world().world) : state.scene;
let result = null, timer = 0;
// Which jobs this player has solved.
let saved = { done: [], secrets: [], seen: [] };
try { saved = { ...saved, ...JSON.parse(localStorage.getItem('reasonable-doubt')) }; } catch {}
const remember = (list, id) => {
  if (saved[list].includes(id)) return;
  saved[list].push(id);
  try { localStorage.setItem('reasonable-doubt', JSON.stringify(saved)); } catch {}
};
// Secret endings stay locked until the job itself is done.
const done = l => saved.done.includes(l.id);
const foundSecret = (l, s) => done(l) && saved.secrets.includes(`${l.id}.${s.id}`);
const found = l => done(l) + (l.secrets || []).filter(s => foundSecret(l, s)).length;
const ruleList = new Map();
const rules = () => ruleList.get(level) || ruleList.set(level, rulesFor(level)).get(level);
const keyRules = () => rules().filter(r => level.key.includes(r[0]));

const actions = {
  menu: () => set({ mode: 'menu', view: null, setting: settings.findIndex(s => s.jobs.includes(level)) }),
  setting: n => { level = settings[+n].jobs[0]; set({ setting: +n, job: levels.indexOf(level), ...fresh() }); },
  job: n => { level = levels[+n]; set({ mode: 'brief', job: +n, ...fresh() }); },
  // The first time anybody enters a room, help opens by itself.
  start: () => { set({ mode: 'stage', view: null, help: !saved.done.length && !saved.secrets.length && !saved.seen.length }); remember('seen', 'help'); },
  help: () => set({ help: !state.help }),
  // One step back: a verdict or a brief goes to the menu, the room to its brief.
  up: () => state.mode === 'brief' || state.mode === 'verdict' ? actions.menu() : set({ mode: 'brief', view: null }),
  rules: (page = 0) => set({ view: 'rules:' + page }),
  back: () => set({ view: null }),
  reset: () => set({ mode: 'stage', ...fresh() }),
  do: move => set({ moves: [...state.moves, move], view: null }),
  undo: () => set({ mode: 'stage', moves: state.moves.slice(0, -1), view: null }),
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
  state = { ...state, help: false, ...patch };
  render();
  if (focus) document.querySelector(`[data-do="${CSS.escape(focus)}"]`)?.focus({ preventScroll: true });
}

const button = (act, label, cls = '', extra = '') =>
  `<button class="${cls}" data-do="${act}" ${extra}>${label}</button>`;

const shut = () => button('back', icon.close, 'icon', 'aria-label="Close"');
const icon = {
  back: '<svg viewBox="0 0 24 24"><path d="M10.5 5L3.5 12l7 7M4 12h16.5"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/></svg>',
  reset: '<svg viewBox="0 0 24 24"><path d="M5.5 8.5a8 8 0 1 1-1.4 5M5 3.5v5.3h5.4"/></svg>',
};

// Sits beside the panel's heading, next to the choices that spend it.
const tally = () => {
  const n = left();
  return `<span class="tally">${n} action${n === 1 ? '' : 's'}${level.bag ? `<br>Bag: ${budget(level, state.scene).bag} free` : ''}</span>`;
};

// What the last drawing showed, so that only new changes are animated.
let last = {}, leant = {};
function freshly(scene) {
  const n = level.world ? state.moves.length : 0, live = state.mode === 'stage';
  const same = last.level === level && live && (!level.world || n > last.n);
  const ids = same ? Object.keys(scene).filter(id => scene[id] !== last.scene[id]) : [];
  last = { level, n, scene };
  return ids;
}

// Crumb tells her story with paper puppets: whoever she suspects hops over to
// the clue. When she suspects nobody, she goes to look for herself.
function drawPuppets(now, scene) {
  const cast = ['crumb', ...level.suspects.map(s => s.id)], key = cast.join();
  const box = $('puppets');
  if (box.dataset.cast !== key) {
    box.dataset.cast = key;
    box.innerHTML = cast.map(id => `<g class="puppet" data-id="${id}">${puppet(id)}</g>`).join('');
  }
  const on = now ? now.clear ? [now.clear] : now.to.length ? now.to : ['crumb'] : [];
  for (const el of box.children) {
    const i = on.indexOf(el.dataset.id);
    el.classList.toggle('on', i >= 0);
    el.classList.toggle('no', i >= 0 && !!now.clear);
    if (i < 0) continue;
    const [x, y] = pin(now.at[0], scene[now.at[0]]);
    el.style.transform = `translate(${Math.min(325, Math.max(35, x + (x < 180 ? 52 : -52) * (i ? -1 : 1)))}px,${Math.min(368, Math.max(150, y - 12))}px)`;
    const hop = el.firstElementChild;
    hop.style.animation = 'none'; hop.getBoundingClientRect(); hop.style.animation = '';
  }
}

function drawRoom() {
  const probing = state.mode === 'probe';
  const steps = probing ? result.steps.slice(0, state.step + 1) : state.mode === 'verdict' ? result.steps : [];
  const now = probing ? steps.at(-1) : null;
  const cleared = steps.at(-1)?.cleared || [];
  const live = state.mode === 'stage', scene = look(), room = rooms[level.room || 'study'], fresh = freshly(scene);
  // Who ends up behind bars.
  const jailed = state.mode !== 'verdict' ? [] : result.secret ? level.secrets.find(s => s.id === result.secret).jail || [] : [result.verdict];
  if (document.body.dataset.room !== (level.room || 'study')) {
    document.body.dataset.room = level.room || 'study';
    $('back').innerHTML = room.backdrop;
  }
  // A lean rocks the whole room, even when it has been asked for twice.
  const tilt = level.items?.includes('tube') && live && state.moves.length > leant.n && leant.level === level && /^tube\.(.*)/.exec(state.moves.at(-1))?.[1];
  leant = { level, n: state.moves.length };
  document.body.dataset.lean = tilt || '';
  const swell = tilt === 'left' && scene.porthole === 'open' ? wave : '';
  const thing = id => {
    const { draw } = objects[id];
    const o = level.objects.find(o => o.id === id);
    // Things that are not part of this job are furniture.
    const plain = level.furniture?.[id] === undefined ? idle[id] : level.furniture[id];
    if (!o) return plain ? `<g class="idle">${draw(plain)}</g>` : '';
    const [x, y, w, h] = hit(id, scene[id]);
    // Things that have left the room cannot be tapped.
    if (!w) return `<g class="obj touched ${fresh.includes(id) ? 'fresh' : ''}" pointer-events="none"><g class="body">${draw(scene[id])}</g></g>`;
    const touched = scene[id] !== o.options[0].id;
    // A changed item keeps a white glint for as long as it can still be used.
    const usable = live && (level.world ? left() > 0 && verbs(level, world().world, id).length : o.options.length > 1);
    // Stone grey: only changes when something else happens.
    const react = level.world && indirect(level, world().world, id);
    const cls = (fresh.includes(id) ? 'fresh ' + (scene.cat === 'out' ? 'away ' : '') : '') + (touched ? 'touched ' : '') + (usable ? 'usable ' : '') + (react ? 'indirect ' : '') + (state.view === 'o:' + id && live ? 'sel' : now?.at.includes(id) ? 'look' : '');
    return `<g class="obj ${cls}" data-do="look ${id}" ${live ? 'tabindex="0" role="button"' : ''} aria-label="${o.name}${touched ? ', changed' : ''}"><g class="body">${draw(scene[id])}</g>
      <rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></g>`;
  };
  const strings = steps.flatMap(s => s.at.flatMap(a => (s.clear ? [s.clear] : s.to).map(t => {
    const [x, y] = pin(a, scene[a]), tx = cardX(level.suspects.findIndex(p => p.id === t)) + 54;
    return `<path class="string ${s === now ? '' : 'old'}" d="M${x} ${y}Q${(x + tx) / 2 + 12} ${(y + 93) / 2 + 16} ${tx} 93"/>`;
  }))).join('');
  $('room').setAttribute('viewBox', state.mode === 'menu' ? '0 236 360 204' : state.mode === 'brief' ? '0 100 360 340' : '0 16 360 424');
  $('live').innerHTML =
    level.suspects.map((s, i) => {
      const n = steps.at(-1)?.points[s.id] || 0;
      return `<g class="obj ${state.view === 's:' + s.id && live ? 'sel' : ''}" data-do="who ${s.id}" ${live ? 'tabindex="0" role="button"' : ''} aria-label="${s.full}, ${s.role}">
        ${portrait(s, cardX(i), part(s.id), cleared.includes(s.id))}${jailed.includes(s.id) ? bars(cardX(i)) : ''}
        <rect x="${cardX(i)}" y="90" width="108" height="6" fill="var(--k)"/><rect x="${cardX(i)}" y="90" width="${Math.min(1, n / 9) * 108}" height="6" fill="#ff5340"/>
        <rect class="hit" x="${cardX(i)}" y="20" width="108" height="76"/></g>`;
    }).join('') +
    '<g class="sway">' + room.under.map(thing).join('') + (room.corpse === false ? '' : victim(level.victim, room.corpse)) + room.over.map(thing).join('') +
    (fresh.includes('flour') && /^spilt$/.test(scene.flour) ? puff : '') + (fresh.includes('cat') ? `<g class="obj touched">${walker(scene.cat)}</g>` : '') +
    swell + '</g>' + tear + `<g pointer-events="none">${strings}</g>`;
  drawPuppets(now, scene);
}

const meter = n => !level.stagedLimit ? '' : `<span class="meter" role="img" aria-label="Looks staged: ${n} of ${level.stagedLimit}">Looks staged ${
  Array.from({ length: level.stagedLimit }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;

function ending() {
  const v = result.verdict;
  if (result.secret) { const s = level.secrets.find(s => s.id === result.secret); return [s.title, s.text]; }
  if (result.won) return [result.framed ? 'A frame-up, framed' : result.staged ? `${suspect(v).name} is arrested` : 'A flawless frame-up', level.win.replace('{fee}', money(result))];
  // One line is enough: Crumb has just explained the rest.
  if (v === 'caught') return ['You are arrested', 'You waited for the cocoa.'];
  if (v === level.client) return ['Your client is arrested', `Every clue leads back to ${suspect(v).name}.`];
  if (v === 'nobody') return ['Nobody is arrested', 'Crumb’s story does not hold together.'];
  if (v === 'staged') return ['“This room is a play.”', 'Crumb would like to meet the director.'];
  return [`${suspect(v).name} is arrested`, 'A lovely frame-up of the wrong person.'];
}
const same = () => level.world ? !state.moves.length : level.objects.every(o => state.scene[o.id] === o.options[0].id);
const money = r => '£' + (level.fee - (r.framed ? 0 : r.staged * 1000)).toLocaleString('en-GB');

// Everything that is true of every job, so that no job has to repeat it.
const help = () => `<div class="top"><h2>How to play</h2>${button('help', icon.close, 'icon', 'aria-label="Close"')}</div>
  <p>Rearrange the room, then call the police. Order matters, and undo is free.</p>
  <ul class="keys"><li><i class="white"></i><span><b>White:</b> tap it to change it.</span></li>
    <li><i class="grey"></i><span><b>Grey:</b> only changes when something else happens. Tap it to see what it reacts to.</span></li>
    <li><i class="orange"></i><span><b>Orange:</b> it has changed. A bright edge means it still can.</span></li></ul>
  <p><b>Inspector Crumb</b> retells the evening, and stops at the first thing that does not fit. Fix that, and call her again.</p>
  <p><b>Do the job</b> to unlock two secret endings. Their titles are your clues. Tap a suspect to read their file.</p>`;

function panel() {
  if (state.help) return help();
  if (state.mode === 'menu') {
    const s = settings[state.setting];
    return `<div class="row tabs">${settings.map((x, i) => button('setting ' + i, x.name, '', `aria-pressed="${x === s}"`)).join('')}</div>
      <p>${s.blurb}</p><div class="opts">${s.jobs.map(l =>
      button('job ' + levels.indexOf(l), `<span>${l.title}<em>${l.tease}</em></span><small>${!done(l) ? '' : l.secrets ? `${found(l)} of ${l.secrets.length + 1} endings` : 'Solved'}</small>`)).join('')}</div>`;
  }

  if (state.mode === 'brief') return `<h2>${level.title}</h2>${level.brief.map(p => `<p>${p}</p>`).join('')}
    <div class="row">${button('start', 'Enter the room', 'go')}</div>`;

  if (state.mode === 'probe') {
    const s = result.steps[state.step];
    return `<div class="top"><strong>Inspector Crumb</strong>${meter(s.staged)}</div>
      <div class="speech">${crumb}<p class="say">“${s.text}”</p></div>
      <div class="row">${button('next', state.step < result.steps.length - 1 ? 'Next' : 'Hear the verdict', 'go')}${button('skip', 'Skip', 'x')}</div>`;
  }

  if (state.mode === 'verdict') {
    const [title, text] = ending();
    const early = result.secret && !done(level), good = result.won || result.secret && !early;
    return `${result.secret && !early ? '<strong>Secret ending</strong>' : ''}<div class="top"><h2>${title}</h2></div><p>${text}</p>${early ? '<p>But that was not the job. Do the job first, and this ending will count.</p>' : ''}${meter(result.staged)}
      <div class="row">${result.won && levels[state.job + 1] ? button('job ' + (state.job + 1), 'Next job', 'go') : ''}${good ? button('reset', 'Another way') : button('rework', 'Fix the scene', 'go')}${button('police', 'Hear it again')}</div>`;
  }

  if (level.world && !state.view?.startsWith('s:')) return worldPanel();
  const close = shut();
  if (state.view?.startsWith('rules')) {
    // Four to a page, so the list never scrolls.
    const page = +state.view.slice(6), pages = Math.ceil(rules().length / 4);
    return `<div class="top"><h2>How Crumb thinks</h2>${close}</div>
      <ul>${rules().slice(page * 4, page * 4 + 4).map(r => `<li>${level.key.includes(r[0]) ? `<strong>${r[1]}</strong>` : r[1]}</li>`).join('')}</ul>
      ${pages > 1 ? button('rules ' + (page + 1) % pages, `More rules (${page + 1} of ${pages})`) : ''}`;
  }

  const [kind, id] = (state.view || '').split(':');
  if (kind === 's') {
    const s = suspect(id);
    return `<div class="top"><h2>${s.full}</h2>${close}</div><strong>${s.role}. ${part(s.id)}.</strong>
      <ul>${s.facts.map(f => `<li>${f}</li>`).join('')}</ul><p>${s.note}</p>`;
  }
  if (kind === 'o') {
    const o = level.objects.find(o => o.id === id);
    return `<div class="top"><h2>${o.name}</h2>${tally()}${close}</div>${o.fact ? `<p>${o.fact}</p>` : ''}<div class="opts">${o.options.map(p => {
      const b = budget(level, { ...state.scene, [id]: p.id });
      const on = state.scene[id] === p.id;
      const why = b.actions < 0 ? 'No actions left' : b.bag < 0 ? 'Bag is full'
        : !p.cost ? 'Free' : `${p.cost} action${p.cost > 1 ? 's' : ''}${p.bag ? ', 1 bag slot' : ''}`;
      return button(`pick ${id} ${p.id}`, `<span>${p.label}</span><small>${why}</small>`, '', `aria-pressed="${on}" ${!on && (b.actions < 0 || b.bag < 0) ? 'disabled' : ''}`);
    }).join('')}</div>`;
  }
  return `<div class="top"><h2>Frame ${suspect(level.target).full}</h2>${tally()}</div>
    <p>Crumb cries foul at ${level.stagedLimit} signs of staging.</p>
    <div class="row">${button('police', 'Call the police', 'go')}${button('rules', 'How Crumb thinks')}</div>
    <p class="key">${keyRules().map(r => r[1]).join(' ')}</p>`;
}

// The titles of this job's endings: always on screen, always the same, as clues.
function endings() {
  if (state.mode === 'menu' || !level.secrets) return '';
  const item = (title, got) => `<li class="${got ? 'got' : ''}"${got ? ' aria-label="' + title + ', found"' : ''}>${title}</li>`;
  return `<ul aria-label="Endings to find">${item('The job', done(level))}${level.secrets.map(s => done(level) ? item(s.title, foundSecret(level, s)) : '<li class="locked" aria-label="Locked until the job is done">Secret</li>').join('')}</ul>`;
}

const left = () => level.world ? level.actions - state.moves.reduce((n, m) => n + cost(m), 0) : budget(level, state.scene).actions;
function worldPanel() {
  const { world: w, notes } = world();
  if (state.view?.startsWith('o:')) {
    const id = state.view.slice(2), can = verbs(level, w, id);
    return `<div class="top"><h2>${items[id].name}</h2>${tally()}${shut()}</div><p>${about(level, w, id)}</p>
      <div class="opts">${can.map(v => {
        const n = v.cost || 1, ok = n <= left();
        return button(`do ${id}.${v.id}`, `<span>${typeof v.label === 'function' ? v.label(w, level) : v.label}</span><small>${ok ? `${n} action${n > 1 ? 's' : ''}` : 'Not enough actions'}</small>`, '', ok ? '' : 'disabled');
      }).join('') || '<p>You cannot change this directly right now.</p>'}</div>`;
  }
  return `<div class="top"><h2>${level.heading || clock(w.clock.time) + (w.clock.time >= level.found ? '. The cocoa is here' : '')}</h2>${tally()}</div>
    ${notes.length ? `<ul class="notes">${notes.map(n => `<li>${n}</li>`).join('')}</ul>` : `<p>${level.goal}</p>`}
    <div class="row">${button('police', 'Call the police', 'go')}${button('undo', 'Undo', '', state.moves.length ? '' : 'disabled')}</div>`;
}

function render() {
  clearTimeout(timer);
  if (state.mode === 'probe' || state.mode === 'verdict') result = level.world ? retell(level, world().world) : investigate(level, state.scene);
  // The way out of a job lives up here, so the panel never needs to scroll.
  $('help').innerHTML = state.mode === 'probe' ? '' : button('help', '?', 'icon ask', `aria-label="How to play" aria-expanded="${!!state.help}"`);
  document.body.dataset.help = !!state.help;
  $('nav').innerHTML = state.mode === 'menu' ? '<h1>Reasonable doubt</h1>' : button('up', icon.back, 'icon', `aria-label="${state.mode === 'brief' || state.mode === 'verdict' ? 'All jobs' : 'Back to the brief'}"`) +
    (state.mode === 'brief' ? '' : button('reset', icon.reset, 'icon', `aria-label="Start over" ${same() ? 'disabled' : ''}`));
  if (state.mode === 'verdict' && result.won) remember('done', level.id);
  if (state.mode === 'verdict' && result.secret && done(level)) remember('secrets', `${level.id}.${result.secret}`);
  document.body.dataset.mode = state.mode;
  drawRoom();
  $('panel').innerHTML = panel();
  $('ends').innerHTML = endings();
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

$('room').innerHTML = `<g id="back"></g><g id="live"></g><g id="puppets" pointer-events="none"></g>`;

// Survive a live reload of the hosted page; does nothing elsewhere.
const hot = window.claude?.hot;
hot?.snapshot?.(() => state);
const boot = data => { if (data?.scene && levels[data.job]) { level = levels[data.job]; state = { ...state, ...fresh(), ...data }; } render(); };
hot?.ready ? hot.ready(boot) : boot(hot?.data);
