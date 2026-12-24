// The physical core. Items hold state, offer verbs, and react to events.
// Nothing here knows about guilt: opening a window makes wind, rain and noise,
// and whatever is listening reacts. Order matters, because time does.
export const START = 8 * 60 + 45, FOUND = 9 * 60 + 30;
export const clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

const rinse = (w, note) => {
  if (w.trophy.cream && w.trophy.at === 'sill') { w.trophy.cream = false; note('The rain rinses the hand cream off the award.'); }
};
const storm = ['gust', 'rain', 'thunder'];

// about: the item's behaviour, always shown. verbs: what you can do. on: how it reacts.
export const items = {
  clock: { name: 'Wall clock', start: { time: START }, about: 'The cocoa arrives at 9:30. Be gone by then.',
    look: s => 'n' + s.time,
    verbs: [1, 2, 3].map(n => ({ id: n > 1 ? 'wait' + n : 'wait', cost: n,
      label: w => `Wait until ${clock(w.clock.time + n * 15)}`,
      when: w => w.clock.time + n * 15 <= FOUND,
      do: (w, note, emit) => {
        note(`It is now ${clock(w.clock.time + n * 15)}.`);
        for (let i = 0; i < n; i++) {
          w.clock.time += 15;
          emit('time');
          if (w.window.open) emit(...storm);
        }
      } })) },
  window: { name: 'Window', start: { open: false }, about: 'There is a proper storm out there: wind, rain and thunder.',
    look: s => s.open ? 'open' : 'shut',
    verbs: [
      { id: 'open', label: 'Open it', when: w => !w.window.open, do: (w, note, emit) => { w.window.open = true; note('The storm comes in.'); emit(...storm); } },
      { id: 'close', label: 'Close it', when: w => w.window.open, do: (w, note) => { w.window.open = false; note('The storm goes back outside.'); } }] },
  candle: { name: 'Candle', start: { lit: true, burnt: 0 }, about: 'It was lit fresh at 8:45. It burns down as time passes, so its length tells the time it went out.',
    look: s => (s.lit ? 'lit' : 'out') + s.burnt,
    verbs: [
      { id: 'snuff', label: 'Blow it out', when: w => w.candle.lit, do: (w, note) => { w.candle.lit = false; note('The candle is out.'); } },
      { id: 'light', label: 'Light it again', when: w => !w.candle.lit, do: (w, note) => {
        if (w.window.open) note('The wind blows it straight out again.');
        else { w.candle.lit = true; note('The candle is lit again.'); } } }],
    on: {
      time: (w, note) => { if (w.candle.lit) { w.candle.burnt++; note('The candle burns lower.'); } },
      gust: (w, note) => { if (w.candle.lit) { w.candle.lit = false; note('The wind snuffs out the candle.'); } } } },
  rug: { name: 'Rug', start: { wet: false, prints: false }, about: 'You have borrowed Bram’s boots. A dry rug will not take a print.',
    look: s => s.prints ? 'wetmud' : s.wet ? 'wet' : 'clean',
    verbs: [{ id: 'stamp', label: 'Stamp about in Bram’s boots', when: w => !w.rug.prints, do: (w, note) => {
      if (w.rug.wet) { w.rug.prints = true; note('Squelch. Lovely clear boot prints.'); } else note('The rug is dry. The boots leave nothing but a smell.');
    } }],
    on: { rain: (w, note) => {
      if (w.rug.prints) { w.rug.prints = false; note('The rain washes the boot prints away.'); }
      if (!w.rug.wet) { w.rug.wet = true; note('The rain soaks the rug.'); }
    } } },
  glasses: { name: 'Sherry glass', start: { lipstick: true }, about: 'Odette’s lipstick is on the rim.',
    look: s => s.lipstick ? 'lipstick' : 'clean',
    verbs: [{ id: 'wipe', label: 'Wipe it', when: w => w.glasses.lipstick, do: (w, note) => { w.glasses.lipstick = false; note('The lipstick is gone.'); } }] },
  parrot: { name: 'Parrot', start: { says: 'Odette, no!' }, about: 'It saw everything. It repeats the last loud thing it heard.',
    look: s => s.says,
    verbs: [{ id: 'shout', label: 'Shout “Bram!” at it', when: w => w.parrot.says !== 'Bram!', do: (w, note) => { w.parrot.says = 'Bram!'; note('The parrot says “Bram!” in your voice.'); } }],
    on: { thunder: (w, note) => { if (w.parrot.says !== 'Boom!') { w.parrot.says = 'Boom!'; note('Thunder. The parrot says “Boom!”'); } } } },
  trophy: { name: 'The murder weapon', start: { cream: true, at: 'floor', curtain: false }, about: 'A marmalade award, smeared with Odette’s orange blossom hand cream. You have nothing to wipe it with but the curtain.',
    look: s => (s.at === 'sill' ? 'sill' : '') + (s.cream ? 'cream' : 'clean') + (s.curtain ? 'curtain' : ''),
    verbs: [
      { id: 'sill', label: 'Put it on the windowsill', when: w => w.trophy.at === 'floor', do: (w, note) => { w.trophy.at = 'sill'; note('The award is on the windowsill.'); if (w.window.open) rinse(w, note); } },
      { id: 'floor', label: 'Put it back on the floor', when: w => w.trophy.at === 'sill', do: (w, note) => { w.trophy.at = 'floor'; note('The award is back by the body.'); } },
      { id: 'curtain', label: 'Wipe it on the curtain', when: w => w.trophy.cream, do: (w, note) => { w.trophy.cream = false; w.trophy.curtain = true; note('The award is clean. The curtain now smells of orange blossom.'); } }],
    on: { rain: rinse } },
};

export const verbs = (w, id) => w.clock.time >= FOUND ? [] : items[id].verbs.filter(v => !v.when || v.when(w));

export const cost = move => { const [id, verb] = move.split('.'); return items[id].verbs.find(v => v.id === verb).cost || 1; };

export function begin() {
  return structuredClone(Object.fromEntries(Object.entries(items).map(([id, i]) => [id, i.start])));
}

// Do one thing, let the consequences ripple, and report what happened.
export function act(world, move) {
  const w = structuredClone(world), notes = [];
  const [id, verb] = move.split('.');
  const note = t => notes.push(t);
  const emit = (...events) => events.forEach(e => Object.values(items).forEach(i => i.on?.[e]?.(w, note, emit)));
  verbs(w, id).find(v => v.id === verb).do(w, note, emit);
  return { world: w, notes: [...new Set(notes)] };
}

// Play a list of moves from the start.
export const replay = moves => moves.reduce((r, m) => act(r.world, m), { world: begin(), notes: [] });

export const looks = w => Object.fromEntries(Object.entries(items).map(([id, i]) => [id, i.look(w[id])]));

// Crumb retells the evening in order and stops at the first thing that breaks
// it. Small oddities do not stop her, but she counts them.
export function retell(level, w) {
  const steps = [], points = { bram: 0, odette: 0, victor: 0 }, cleared = [];
  let doubt = 0;
  const say = (text, at, { to = [], n = 3, stage = 0, clear = null, stop = false } = {}) => {
    to.forEach(id => { points[id] += n; });
    doubt += stage;
    if (clear) cleared.push(clear);
    steps.push({ text, at: [at], to, stage, clear, points: { ...points }, cleared: [...cleared], staged: doubt });
    return stop;
  };
  const end = (verdict, broke = true) => ({ steps, verdict, staged: doubt, framed: false, won: verdict === level.target, breaker: broke ? steps.length - 1 : -1 });
  const stop = { stop: true };
  const out = START + w.candle.burnt * 15;

  if (w.clock.time >= FOUND) { say('It is 9:30. The cocoa has arrived, and so have I. And who might you be, holding those boots?', 'clock', stop); return end('caught'); }
  // When?
  if (w.candle.lit) { say('The candle is still burning, so it cannot tell me when this happened. And if I have no time, I have no case.', 'candle', stop); return end('nobody'); }
  if (out <= 540) { say(`The candle went out at ${clock(out)}. Bram was in the greenhouse with the vicar until nine, admiring a marrow. It was not him.`, 'candle', { clear: 'bram' }); return end('nobody'); }
  say(`The candle has burnt down to ${clock(out)}. So that is when the storm got in.`, 'candle');
  // How?
  if (!w.rug.wet) { say('But the window is shut and the rug is bone dry. Nobody came in from the garden tonight.', 'window', stop); return end('nobody'); }
  if (!w.window.open) say('The rug is soaked, yet the window is shut. A burglar who closes up after himself. How considerate.', 'window', { stage: 1 });
  else say('The window is wide open and the rug is soaked. Somebody climbed in from the garden.', 'window');
  // Who?
  if (!w.rug.prints) { say('But a wet rug, and not a single footprint on it? Then nobody climbed in. Somebody merely opened a window.', 'rug', stop); return end('nobody'); }
  say('Size eleven boots, straight from the flowerbed, with a trace of begonia. Hello, Bram.', 'rug', { to: ['bram'], n: 6 });
  // Does anything say otherwise?
  if (w.trophy.cream) { say('But the murder weapon, this marmalade award, is covered in orange blossom hand cream. Bram does not moisturise. Odette does.', 'trophy', { to: ['odette'], n: 9 }); return end('odette'); }
  if (w.trophy.curtain) { say('But somebody wiped orange blossom hand cream on the curtain. Bram does not moisturise. Odette does.', 'window', { to: ['odette'], n: 9 }); return end('odette'); }
  say('The award has been rained on. Not a trace left on it. Just Bram’s luck that everything else points to him.', 'trophy', { to: ['bram'], n: 3 });
  if (w.parrot.says === 'Odette, no!') { say('And the parrot says… “Odette, no!” Well. That is rather specific.', 'parrot', { to: ['odette'], n: 9 }); return end('odette'); }
  if (w.parrot.says === 'Bram!') say('The parrot keeps saying “Bram!” in a voice I do not recognise. Who taught it that tonight?', 'parrot', { stage: 1 });
  else say('The parrot will only say “Boom!” The one witness, and it was listening to the weather.', 'parrot');
  if (w.glasses.lipstick) say('Plum lipstick on the glass. Odette was here for a sherry, then. I shall remember that.', 'glasses', { stage: 1 });
  if (doubt >= level.stagedLimit) return end('staged');
  return end('bram', false);
}
