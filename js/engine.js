// The detective. Pure logic: a level plus a staged scene in, a list of
// spoken deductions and a verdict out. No randomness, no hidden modifiers.

export const RULES = [
  ['time', 'A stopped clock gives the time of death.'],
  ['alibi', 'Anyone with an alibi for that time is cleared.'],
  ['late', 'Nobody dies after their body is found.'],
  ['trace', 'Personal traces point to their owner.'],
  ['hand', 'A cut shows which hand made it.'],
  ['wiped', 'A wiped weapon means a careful killer, and careful killers do not leave their names behind.'],
  ['guest', 'Two glasses means a welcome guest, not a stranger.'],
  ['forced', 'Glass on the carpet means a break-in. Welcome guests use the door.'],
  ['fake', 'Glass on the lawn means the window was broken from inside. Very suspicious.'],
  ['motive', 'Paperwork left open is a motive, and a diary entry is an appointment.'],
  ['moved', 'A gap in the dust, or a clock rewound: somebody has been tidying.'],
  ['clash', 'Two clues that cannot both be true look staged. So do the belongings of somebody who was elsewhere.'],
  ['perfect', 'Too much proof looks planted: a fourth clue against one person, or a second clue with a name on it.'],
  ['last', 'If everyone else has an alibi, whoever is left looks very guilty, even with little evidence.'],
  ['framer', 'If a room is blatantly staged against one person, with four clues or more, she arrests the one other suspect who left a trace.'],
];

export const clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

export const initial = level =>
  Object.fromEntries(level.objects.map(o => [o.id, o.options[0].id]));

const option = (o, scene) => o.options.find(x => x.id === scene[o.id]);

export function budget(level, scene) {
  const picked = level.objects.map(o => option(o, scene));
  const sum = k => picked.reduce((n, p) => n + (p[k] || 0), 0);
  return { actions: level.actions - sum('cost'), bag: level.bag - sum('bag') };
}

// Every scene a player can afford in a level.
export function* scenes(level, i = 0, scene = initial(level)) {
  if (i === level.objects.length) { yield scene; return; }
  const { id, options } = level.objects[i];
  for (const o of options) {
    const s = { ...scene, [id]: o.id };
    const b = budget(level, s);
    if (b.actions >= 0 && b.bag >= 0) yield* scenes(level, i + 1, s);
  }
}

// The rules that can come up in a level, with the ones that matter most first.
export function rulesFor(level) {
  const used = new Set();
  for (const s of scenes(level)) for (const step of investigate(level, s).steps) used.add(step.rule);
  const rank = r => level.key.includes(r[0]) ? 0 : 1;
  return RULES.filter(r => used.has(r[0])).sort((a, b) => rank(a) - rank(b));
}

export function investigate(level, scene) {
  const { suspects } = level;
  const by = id => suspects.find(s => s.id === id);
  const clues = level.objects.map(o => ({ ...option(o, scene), at: o.id }));
  const points = Object.fromEntries(suspects.map(s => [s.id, 0]));
  const pointing = Object.fromEntries(suspects.map(s => [s.id, []]));
  const cleared = new Set();
  const steps = [];
  let staged = 0;

  // Every change to the case goes through here, so every change is shown.
  function say(rule, text, { at = [], add = {}, stage = 0, clear = null } = {}) {
    for (const [id, n] of Object.entries(add)) {
      points[id] += n;
      if (n > 0) pointing[id].push(...at);
    }
    staged += stage;
    if (clear) cleared.add(clear);
    steps.push({ rule, text, at, to: Object.keys(add).filter(id => add[id] > 0),
      stage, clear, points: Object.fromEntries(Object.entries(points).map(([k, n]) => [k, Math.max(0, n)])), staged, cleared: [...cleared] });
  }

  // First pass: look at each thing in the room.
  for (const c of clues) {
    const at = [c.at];
    if (c.trace) say('trace', c.say, { at, add: { [c.trace]: c.weight || 2 } });
    if (c.hand) {
      const match = suspects.filter(s => s.hand === c.hand);
      const n = match.length === 1 ? 2 : 1;
      say('hand', c.say, { at, add: Object.fromEntries(match.map(s => [s.id, n])) });
    }
    if (c.wiped) say('wiped', c.say, { at });
    if (c.motive) say('motive', c.say, { at, add: { [c.motive]: 2 } });
    if (c.moved) say('moved', c.movedSay, { at, stage: 1 });
    if (c.guest) say('guest', c.say, { at,
      add: Object.fromEntries(suspects.filter(s => !s.welcome).map(s => [s.id, -2])) });
    if (c.entry === 'forced') say('forced', c.say, { at,
      add: Object.fromEntries(suspects.map(s => [s.id, s.welcome ? -2 : 2])) });
    if (c.entry === 'fake') say('fake', c.say, { at, stage: 3 });
  }

  // Second pass: do the clues agree with each other?
  const timed = clues.find(c => c.time);
  if (!timed) {
    if (clues.some(c => c.at === 'clock')) say('time', level.lines.noTime, { at: ['clock'] });
  } else if (timed.time > level.foundAt) {
    say('late', level.lines.late, { at: [timed.at], stage: 4 });
  } else {
    say('time', timed.say, { at: [timed.at] });
    for (const s of suspects) {
      if (timed.time >= s.alibi.from && timed.time <= s.alibi.to)
        say('alibi', s.alibi.say, { at: [timed.at], clear: s.id });
    }
  }
  const left = suspects.filter(s => !cleared.has(s.id));
  if (left.length === 1)
    say('last', `Everyone else is accounted for. That leaves ${left[0].name}.`,
      { at: [timed.at], add: { [left[0].id]: 3 } });
  for (const c of clues) {
    if (c.trace && cleared.has(c.trace))
      say('clash', `${by(c.trace).name} was elsewhere at ${clock(timed.time)}. So who left ${c.noun}?`,
        { at: [c.at, timed.at], stage: 2 });
  }
  const guest = clues.find(c => c.guest);
  const forced = clues.find(c => c.entry === 'forced');
  if (guest && forced)
    say('clash', level.lines.guestBurglar, { at: [guest.at, forced.at], stage: 2 });
  const wiped = clues.find(c => c.wiped);
  const names = clues.filter(c => c.signed);
  const signed = names.find(c => c.trace); // dropped by the killer, not written by the victim
  if (wiped && signed)
    say('clash', level.lines.wipedSigned, { at: [wiped.at, signed.at], stage: 2 });
  if (names.length > 1)
    say('perfect', level.lines.twoNames, { at: names.map(c => c.at), stage: 2 });
  let patsy = null;
  for (const s of suspects) {
    const at = [...new Set(pointing[s.id])];
    if (!cleared.has(s.id) && at.length > 3) {
      patsy = s;
      say('perfect', `${at.length} separate clues, all pointing at ${s.name}. ${level.lines.perfect}`,
        { at, stage: at.length - 3 });
    }
  }

  // Verdict.
  const rank = suspects.filter(s => !cleared.has(s.id))
    .sort((a, b) => points[b.id] - points[a.id]);
  const [top, next] = rank;
  let verdict = 'nobody';
  let framed = false;
  if (staged >= level.stagedLimit) {
    verdict = 'staged';
    // A staged room needs a stager. If it is a blatant frame-up of one suspect
    // and exactly one other left a clue behind, Crumb arrests that one.
    const others = suspects.filter(s => patsy && s !== patsy && !cleared.has(s.id) && pointing[s.id].length);
    if (others.length === 1) {
      const [o] = others;
      framed = true;
      verdict = o.id;
      say('framer', `Somebody badly wants me to arrest ${patsy.name}. Somebody who was careless enough to leave a trace. Hello, ${o.name}.`,
        { at: [...new Set(pointing[o.id])], add: { [o.id]: 3 } });
    }
  }
  else if (top && points[top.id] >= level.proof &&
    (!next || points[top.id] - points[next.id] >= level.lead)) verdict = top.id;

  return { steps, verdict, framed, points, staged, cleared: [...cleared],
    won: verdict === level.target, breaker: breaker(level, steps, verdict) };
}

// The single deduction that cost the player the job, as an index into steps.
function breaker(level, steps, verdict) {
  if (verdict === level.target) return -1;
  const worst = f => steps.reduce((b, s, i) => f(s) > (b < 0 ? 0 : f(steps[b])) ? i : b, -1);
  const framer = steps.findIndex(s => s.rule === 'framer');
  if (framer >= 0) return framer;
  if (verdict === 'staged') return worst(s => s.stage);
  const cleared = steps.findIndex(s => s.clear === level.target);
  if (cleared >= 0) return cleared;
  if (verdict !== 'nobody') return steps.findIndex(s => s.to.includes(verdict));
  return -1; // simply not enough evidence; the verdict text says so
}
