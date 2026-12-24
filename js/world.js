// The physical core. Items hold state, offer verbs, and react to events.
// A level picks items, sets how they start, and tells Crumb's story (levels/storm.js).
// Nothing here knows about guilt: opening a window makes wind, rain and noise,
// and whatever is listening reacts. Order matters, because time does.
export const clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

const rinse = (w, note) => {
  const t = w.trophy;
  if (t.cream && t.at === 'sill') { t.cream = false; note('The rain rinses the hand cream off the award.'); }
  if (t.curtain) { t.curtain = false; note('The rain rinses the hand cream out of the curtain.'); }
};
const hear = (w, note, noise, why) => {
  if (w.parrot.hall || w.parrot.says === noise) return;
  w.parrot.says = noise;
  note(`${why} The parrot says “${noise}”`.trim());
};
const storm = ['gust', 'rain', 'thunder'];
const print = (w, who) => { w.flour.tracks = [...new Set([...w.flour.tracks, who])].sort(); };
// The cat always takes the same way across the kitchen: past the body.
const cross = (w, note) => { if (w.flour.spilled) { print(w, 'paws'); note('She leaves paw prints in the flour.'); } };

// The theatre. Whatever comes down stops at the stage, unless the trapdoor is open.
const flatten = (w, note) => { if (!w.fan.flat) { w.fan.flat = true; note('It flattens Odette’s fan.'); } };
const dropChandelier = (w, note) => {
  w.chandelier.at = w.trap.open ? 'below' : 'stage';
  note(w.trap.open ? 'The chandelier falls through the trapdoor.' : 'The chandelier crashes onto the stage.');
  if (w.body.at === w.chandelier.at) note('It lands on her cloud.');
  if (!w.trap.open) flatten(w, note);
};
const dropBody = (w, note) => {
  Object.assign(w.body, { at: w.trap.open ? 'below' : 'stage', fell: true, hooked: false });
  note(w.trap.open ? 'Down comes the cloud, straight through the trapdoor.' : 'Down comes the cloud, onto the stage.');
  if (!w.trap.open && !w.fan.flat) { w.fan.flat = true; note('It flattens Odette’s fan.'); }
};

// The ship. Everything loose slides the way the ship leans, until something stops it.
// Shelf: out of the porthole on the left, off the end on the right.
// Floor: up against the wall on the left, out of the door on the right.
const loose = { telescope: 'The telescope', pearls: 'The string of pearls' };
const floor = ['left', 'right'], shelf = ['shelf', 'ledge'];
const lean = (w, side, note) => {
  const things = Object.keys(loose).filter(id => w[id]), g = w.penguin, inside = g && g.at !== 'home';
  const wave = side === 'left' && w.porthole.open;
  const way = side === 'right' && w.cabin.open && w.trunk?.at !== 'right';
  if (inside) {
    if (way) {
      g.at = 'home';
      const got = things.find(id => w[id].at === 'penguin');
      if (got) w[got].at = 'home';
      note(`The penguin slides out of the door${got ? ' with ' + loose[got].toLowerCase() : ''}, and goes home to bed.`);
    } else g.at = side;
  }
  for (const id of things) {
    const t = w[id];
    if (t.cased) { t.cased = false; note('The jewel case tips over. The pearls are loose on the shelf.'); }
    else if (shelf.includes(t.at)) {
      if (side === 'right') { t.at = 'right'; note(`${loose[id]} falls off the end of the shelf.`); }
      else if (wave) { t.at = 'sea'; note(`${loose[id]} goes out of the porthole. Splash.`); }
      else if (t.at === 'shelf') { t.at = 'ledge'; note(`${loose[id]} slides up to the porthole.`); }
    } else if (floor.includes(t.at)) {
      if (way) { t.at = 'hall'; note(`${loose[id]} slides out into the corridor.`); }
      else if (t.at !== side) { t.at = side; note(`${loose[id]} slides across the floor.`); }
    }
  }
  if (w.trunk && w.trunk.at !== side) {
    w.trunk.at = side;
    note(side === 'left' ? 'The trunk rolls away from the door.' : w.cabin.open ? 'The trunk gets stuck in the doorway.' : 'The trunk rolls up against the door.');
  }
  if (wave) {
    note('A wave comes in.');
    for (const id of things) if (w[id].at === 'penguin') { w[id].at = 'left'; note(`The penguin is delighted, and drops ${loose[id].toLowerCase()}.`); }
    if (w.telescope.at === 'left' && w.telescope.cream) { w.telescope.cream = false; note('It washes the hand cream off the telescope.'); }
  } else if (g && g.at !== 'home' && !things.some(id => w[id].at === 'penguin')) {
    const got = ['pearls', 'telescope'].find(id => w[id]?.at === g.at);
    if (got) { w[got].at = 'penguin'; note(`The penguin picks up ${loose[got].toLowerCase()}.`); }
  }
};
const place = t => ({ shelf: 'on the shelf', ledge: 'on the shelf', left: 'on the floor', right: 'on the floor', penguin: 'with the penguin' })[t.at];

// about: the item's behaviour, always shown. verbs: what you can do. on: how it reacts.
export const items = {
  // The kitchen
  flour: { name: 'Flour', start: { spilled: false, tracks: [] },
    about: w => w.flour.spilled ? 'It is all over the floor, around the body. It shows the prints of anyone who crosses it.' : 'A large bag of it. If it were on the floor, it would show the prints of anyone who crossed it.',
    look: s => (s.spilled ? 'spilt' : 'bag') + s.tracks.join(''),
    verbs: [
      { id: 'spill', label: 'Knock it over', when: w => !w.flour.spilled, do: (w, note) => { w.flour.spilled = true; note('Flour goes all over the floor.'); } },
      { id: 'boots', label: 'Walk Bram’s boots through it', when: w => w.flour.spilled && !w.flour.tracks.includes('boots'), do: (w, note) => { print(w, 'boots'); note('There are large boot prints in the flour.'); } },
      { id: 'shoes', label: 'Walk Odette’s shoes through it', when: w => w.flour.spilled && !w.flour.tracks.includes('shoes'), do: (w, note) => { print(w, 'shoes'); note('There are elegant shoe prints in the flour.'); } },
      { id: 'sweep', label: 'Sweep it up, prints and all', when: w => w.flour.spilled, do: (w, note) => { w.flour = { spilled: false, tracks: [] }; note('The floor is clean. There is plenty more flour in the bag.'); } }] },
  stove: { name: 'Stove', start: { lit: false }, about: w => w.stove.lit ? 'It is hot. It will warm anything you put on it.' : 'It is cold. Once lit, it will warm anything on top of it.',
    look: s => s.lit ? 'lit' : 'cold',
    verbs: [{ id: 'light', label: 'Light it', when: w => !w.stove.lit, do: (w, note, emit) => { w.stove.lit = true; note('The stove is hot.'); emit('heat'); } }] },
  door: { name: 'Garden door', start: { open: false }, about: 'It leads to the garden. The cat goes out whenever it opens.',
    look: s => s.open ? 'open' : 'shut',
    verbs: [
      { id: 'open', label: 'Open it', when: w => !w.door.open, do: (w, note, emit) => { w.door.open = true; note('The garden door is open.'); emit('door'); } },
      { id: 'close', label: 'Close it', when: w => w.door.open, do: (w, note) => { w.door.open = false; note('The garden door is shut.'); } }] },
  salmon: { name: 'Murder weapon', start: { state: 'frozen', at: 'floor' },
    about: w => ({ frozen: 'A frozen salmon, with Odette’s hand print in the ice. If it got warm, the print would melt.', thawed: 'A warm salmon. The hand print has melted.', eaten: 'Only bones are left.' })[w.salmon.state],
    look: s => `${s.at}-${s.state}`,
    verbs: [
      { id: 'stove', label: 'Put it on the stove', when: w => w.salmon.at === 'floor', do: (w, note, emit) => { w.salmon.at = 'stove'; note('The salmon is on the stove.'); if (w.stove.lit) emit('heat'); } },
      { id: 'floor', label: 'Put it back on the floor', when: w => w.salmon.at === 'stove' && w.salmon.state !== 'eaten', do: (w, note) => { w.salmon.at = 'floor'; note('The salmon is back by the body.'); } }],
    on: { heat: (w, note, emit) => {
      if (w.salmon.at !== 'stove' || w.salmon.state !== 'frozen') return;
      w.salmon.state = 'thawed'; note('The salmon thaws. The hand print melts away.'); emit('fish');
    } } },
  cat: { name: 'Duchess', start: { at: 'basket' }, verbs: [],
    about: (w, level) => ({ out: 'She is out in the garden, being innocent.', stove: 'She is full of salmon, and very pleased with herself.' })[w.cat.at]
      || `Fast asleep. Nobody can tell her what to do. But she cannot resist the smell of warm fish${level.items.includes('door') ? ', and she goes out whenever the door opens' : ''}.`,
    look: s => s.at,
    on: {
      fish: (w, note) => { if (w.cat.at !== 'basket') return; w.cat.at = 'stove'; w.salmon.state = 'eaten'; note('The cat smells fish. She walks over and eats it all.'); cross(w, note); },
      door: (w, note) => { if (w.cat.at === 'out') return; w.cat.at = 'out'; note('The cat runs out into the garden.'); cross(w, note); },
    } },

  // The theatre
  spotlight: { name: 'Spotlight', start: { aim: 'stage' }, about: 'It points at the stage every night. It is hot enough to burn through a rope.',
    look: s => s.aim,
    verbs: [
      { id: 'rope', label: 'Point it at the rope', when: w => w.spotlight.aim === 'stage', do: (w, note, emit) => { w.spotlight.aim = 'rope'; note('The spotlight is on the rope.'); emit('scorch'); } },
      { id: 'stage', label: 'Point it back at the stage', when: w => w.spotlight.aim === 'rope', do: (w, note) => { w.spotlight.aim = 'stage'; note('The spotlight is back on the stage.'); } }] },
  trap: { name: 'Trapdoor', start: { open: false }, about: 'It is in the middle of the stage. When it is open, whatever is above it falls through.',
    look: s => s.open ? 'open' : 'shut',
    verbs: [
      { id: 'open', label: 'Open it', when: w => !w.trap.open, do: (w, note) => {
        w.trap.open = true; note('The trapdoor is open.');
        if (w.body.at === 'stage' && !w.body.hooked) { w.body.at = 'below'; note('Her cloud falls through it.'); }
        if (w.chandelier.at === 'stage') { w.chandelier.at = 'below'; note('The chandelier falls through it.'); if (w.body.at === 'below') note('It lands on her cloud.'); }
      } },
      { id: 'close', label: 'Close it', when: w => w.trap.open && !(w.body.hooked && w.body.at === 'below'), do: (w, note) => { w.trap.open = false; note('The trapdoor is shut.'); } }] },
  rope: { name: 'Rope', start: { state: 'tied' },
    about: (w, level) => ({ loose: 'The knot is undone.', burnt: 'It is scorched right through.' })[w.rope.state] || (level.without ? 'An old rope. It holds up the chandelier. A flame, or anything as hot, would snap it.'
      : `One end holds up the chandelier. The other has a hook for flying her cloud, which reaches the stage${w.trap.open ? ', and through the trapdoor' : ''}. The chandelier is heavier than she and the cloud together.`),
    look: (s, w) => [s.state, w.body.hooked ? w.body.at : 'free', w.chandelier.at].join('-'),
    verbs: [
      { id: 'hook', label: 'Hook her cloud onto it', when: w => w.rope.state === 'tied' && !w.body.hooked && (w.body.at === 'stage' || w.trap.open), do: (w, note) => { w.body.hooked = true; note('Her cloud is on the hook.'); } },
      { id: 'unhook', label: 'Unhook her cloud', when: w => w.body.hooked, do: (w, note) => {
        if (w.body.at === 'up') return dropBody(w, note);
        w.body.hooked = false; note('Her cloud is off the hook.');
        if (w.body.at === 'stage' && w.trap.open) { w.body.at = 'below'; note('It falls through the trapdoor.'); }
      } },
      { id: 'loose', label: 'Release chandelier', when: w => w.rope.state === 'tied', do: (w, note) => {
        w.rope.state = 'loose'; note('The rope runs free.');
        if (w.body.hooked) { w.body.at = 'up'; note('The chandelier goes down, and her cloud goes up.'); }
        dropChandelier(w, note);
      } }],
    on: { scorch: (w, note) => {
      if (w.rope.state === 'burnt') return;
      w.rope.state = 'burnt'; note('The rope snaps.');
      const flying = w.body.at === 'up';
      if (w.chandelier.at === 'up') dropChandelier(w, note);
      if (flying) dropBody(w, note);
      w.body.hooked = false;
    } } },
  body: { name: 'The leading lady', start: { at: 'stage', hooked: false, fell: false }, verbs: [], on: {},
    about: w => ({ stage: 'She is on her painted cloud, on top of the trapdoor.', below: 'She is on her painted cloud, under the stage.', up: 'She is floating on her painted cloud. It suits her.' })[w.body.at] + (w.body.hooked ? ' It is on the hook.' : ' It is too heavy for you to move.'),
    look: s => `${s.who}-${s.at}${s.fell ? '-fell' : ''}` },
  chandelier: { name: 'Chandelier', start: { at: 'up' }, verbs: [], on: {},
    about: w => w.chandelier.at === 'up' ? 'The rope holds it up. If the rope goes, so does the chandelier, and it will flatten anything it lands on.' : 'It is much too heavy for you to move. It could still fall further.', look: s => s.at },
  fan: { name: 'Odette’s fan', start: { flat: false }, verbs: [], on: {},
    about: w => w.fan.flat ? 'It is in splinters. It could be anybody’s.' : 'It says “O.P.” in gold. It is caught between the boards. Something heavy landing on the stage would flatten it.', look: s => s.flat ? 'flat' : 'whole' },

  // The ship
  tube: { name: 'Speaking tube', start: { last: 'none' }, about: 'The captain does whatever it tells him. When the ship leans, everything loose slides that way.',
    look: s => s.last,
    verbs: ['left', 'right'].map(side => ({ id: side, label: `Order the ship to lean ${side}`, do: (w, note) => {
      let quiet = true;
      w.tube.last = side;
      lean(w, side, t => { quiet = false; note(t); });
      if (quiet) note(`The ship leans ${side}. Nothing else moves.`);
    } })) },
  porthole: { name: 'Porthole', start: { open: false }, about: 'If it is open when the ship leans left, things on the shelf go out, and a wave comes in. The wave washes whatever is on the floor.',
    look: s => s.open ? 'open' : 'shut',
    verbs: [
      { id: 'open', label: 'Open it', when: w => !w.porthole.open, do: (w, note) => { w.porthole.open = true; note('The porthole is open.'); } },
      { id: 'close', label: 'Close it', when: w => w.porthole.open, do: (w, note) => { w.porthole.open = false; note('The porthole is shut.'); } }] },
  cabin: { name: 'Cabin door', start: { open: false },
    about: w => w.trunk?.at === 'right' && w.cabin.open ? 'The trunk is stuck in it. Nothing can get past, and it will not shut.' : 'If it is open when the ship leans right, things on the floor slide out into the corridor.',
    look: s => s.open ? 'open' : 'shut',
    verbs: [
      { id: 'open', label: 'Open it', when: w => !w.cabin.open && w.trunk?.at !== 'right', do: (w, note) => { w.cabin.open = true; note('The door is open.'); } },
      { id: 'close', label: 'Close it', when: w => w.cabin.open && w.trunk?.at !== 'right', do: (w, note) => { w.cabin.open = false; note('The door is shut.'); } }] },
  telescope: { name: 'Murder weapon', start: { at: 'shelf', cream: true }, verbs: [], on: {},
    about: w => `A heavy brass telescope, ${place(w.telescope)}${w.telescope.cream ? ', smeared with Odette’s hand cream. Seawater would wash it off' : '. The hand cream is off it'}. It will not lie still long enough for you to pick it up.`,
    look: (s, w) => (s.at === 'hall' && !w.cabin.open ? 'gone' : s.at === 'penguin' ? w.penguin.at + 'held' : s.at) + (s.cream ? '-cream' : '-clean') },
  pearls: { name: 'Pearls', start: { at: 'shelf', cased: false }, verbs: [], on: {},
    about: w => w.pearls.cased ? 'Odette’s pearls, in a jewel case on the shelf. The first time the ship leans, the case will tip over. After that, the pearls are loose.' : `Odette’s pearls, ${place(w.pearls)}. They slide wherever the ship leans.`,
    look: (s, w) => s.cased ? 'cased' : s.at === 'hall' && !w.cabin.open ? 'gone' : s.at === 'penguin' ? w.penguin.at + 'held' : s.at },
  penguin: { name: 'The ship’s penguin', start: { at: 'right' }, verbs: [], on: {},
    about: 'He slides too. He picks up whatever slides up to him, one thing at a time, and pearls first. A wave makes him drop it. If he gets out, he goes home to Bram’s cabin.',
    look: s => s.at },
  trunk: { name: 'Trunk', start: { at: 'left' }, verbs: [], on: {},
    about: w => 'It is on wheels, and very heavy. It is too wide for the door.' + (w.trunk.at === 'right' ? w.cabin.open ? ' It is stuck in the doorway.' : ' Nobody could open the door with that against it.' : ' If it rolled up against the door, nobody could get in.'),
    look: s => s.at },

  // The study
  clock: { name: 'Wall clock', start: { time: 525 }, about: (w, level) => `The cocoa arrives at ${clock(level.found)}. Be gone by then.`,
    look: s => 'n' + s.time,
    verbs: [1, 2, 3].map(n => ({ id: n > 1 ? 'wait' + n : 'wait', cost: n,
      label: w => `Wait until ${clock(w.clock.time + n * 15)}`,
      when: (w, level) => w.clock.time + n * 15 <= level.found,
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
      { id: 'close', label: 'Close it', when: w => w.window.open, do: (w, note) => { w.window.open = false; note('The storm goes back outside.'); } },
      { id: 'slam', label: 'Slam it', when: w => w.window.open, do: (w, note, emit) => { w.window.open = false; note('Bang. The storm goes back outside.'); emit('gust', 'bang'); } }] },
  candle: { name: 'Candle', start: { lit: true, burnt: 0 }, about: (w, level) => `It was lit fresh at ${clock(level.litAt)}. It only burns down while it is lit, so its length tells Crumb when it went out.`,
    look: s => (s.lit ? 'lit' : 'out') + s.burnt,
    verbs: [
      { id: 'snuff', label: 'Blow it out', when: w => w.candle.lit, do: (w, note) => { w.candle.lit = false; note('The candle is out.'); } },
      { id: 'light', label: 'Light it again', when: w => !w.candle.lit, do: (w, note) => {
        if (w.window.open) note('The wind blows it straight out again.');
        else { w.candle.lit = true; note('The candle is lit again.'); } } }],
    on: {
      time: (w, note) => { if (w.candle.lit) { w.candle.burnt++; note('The candle burns lower.'); } },
      gust: (w, note) => { if (w.candle.lit) { w.candle.lit = false; note('The wind snuffs out the candle.'); } } } },
  rug: { name: 'Rug', start: { wet: 0, prints: false }, about: 'You have borrowed Bram’s boots. A dry rug will not take a print. A wet one dries in half an hour, if the window is shut.',
    look: s => (s.wet ? 'wet' : s.prints ? '' : 'clean') + (s.prints ? 'mud' : ''),
    verbs: [{ id: 'stamp', label: 'Stamp about in Bram’s boots', when: w => !w.rug.prints, do: (w, note) => {
      if (w.rug.wet) { w.rug.prints = true; note('Squelch. Lovely clear boot prints.'); } else note('The rug is dry. The boots leave nothing but a smell.');
    } }],
    on: { rain: (w, note) => {
      if (w.rug.prints) { w.rug.prints = false; note('The rain washes the boot prints away.'); }
      if (!w.rug.wet) note('The rain soaks the rug.');
      w.rug.wet = 2; // quarters of an hour until dry
    },
    time: (w, note) => {
      if (w.window.open || !w.rug.wet) return;
      w.rug.wet--;
      note(w.rug.wet ? 'The rug is drying.' : w.rug.prints ? 'The rug dries, and so do the boot prints.' : 'The rug is dry.');
    } } },
  glasses: { name: 'Sherry glass', start: { lipstick: true }, about: 'Odette’s lipstick is on the rim.',
    look: s => s.lipstick ? 'lipstick' : 'clean',
    verbs: [{ id: 'wipe', label: 'Wipe it', when: w => w.glasses.lipstick, do: (w, note) => { w.glasses.lipstick = false; note('The lipstick is gone.'); } }] },
  parrot: { name: 'Parrot', start: { says: 'Odette, no!', hall: false }, about: 'It saw everything. It repeats the last loud thing it heard.',
    look: s => (s.hall ? 'hall' : '') + s.says,
    verbs: [
      { id: 'shout', label: 'Shout “Bram!” at it', when: w => w.parrot.says !== 'Bram!', do: (w, note) => { w.parrot.says = 'Bram!'; note('The parrot says “Bram!” in your voice.'); } },
      { id: 'hall', label: 'Put it out in the hall', when: w => !w.parrot.hall, do: (w, note) => { w.parrot.hall = true; note('The parrot is out in the hall with Odette.'); } },
      { id: 'back', label: 'Bring it back in', when: w => w.parrot.hall, do: (w, note) => { w.parrot.hall = false; note(`The parrot is back. It says “${w.parrot.says}”`); } }],
    on: { thunder: (w, note) => hear(w, note, 'Boom!', 'Thunder.'), bang: (w, note) => hear(w, note, 'Bang!', ''),
      time: (w, note) => { if (w.parrot.hall && w.parrot.says !== 'Tra la la!') { w.parrot.says = 'Tra la la!'; note('Out in the hall, Odette hums some opera. The parrot joins in.'); } } } },
  trophy: { name: 'Murder weapon', start: { cream: true, at: 'floor', curtain: false, struck: false }, about: w => 'A marmalade award, solid metal' + (w.trophy.cream ? ', smeared with Odette’s orange blossom hand cream. You have nothing to wipe it with but the curtain.' : '. The hand cream is off it.'),
    look: s => (s.at === 'sill' ? 'sill' : '') + (s.struck ? 'burnt' : s.cream ? 'cream' : 'clean') + (s.curtain ? 'curtain' : ''),
    verbs: [
      { id: 'sill', label: 'Put it on the windowsill', when: w => w.trophy.at === 'floor', do: (w, note) => { w.trophy.at = 'sill'; note('The award is on the windowsill.'); if (w.window.open) rinse(w, note); } },
      { id: 'floor', label: 'Put it back on the floor', when: w => w.trophy.at === 'sill', do: (w, note) => { w.trophy.at = 'floor'; note('The award is back by the body.'); } },
      { id: 'curtain', label: 'Wipe it on the curtain', when: w => w.trophy.cream, do: (w, note) => { w.trophy.cream = false; w.trophy.curtain = true; note('The award is clean. The curtain now smells of orange blossom.'); if (w.window.open) rinse(w, note); } }],
    on: { rain: rinse, time: (w, note) => {
      if (w.trophy.at !== 'sill' || !w.window.open || w.trophy.struck) return;
      Object.assign(w.trophy, { struck: true, cream: false });
      note('Lightning strikes the award. It is a slightly different shape now.');
    } } },
};

// Only the items a level uses are in its world, so only they react.
export const verbs = (level, w, id) => w.clock?.time >= level.found ? []
  : items[id].verbs.filter(v => !level.without?.includes(`${id}.${v.id}`) && (!v.when || v.when(w, level)));
export const about = (level, w, id) => {
  const a = level.about?.[id] || items[id].about;
  return typeof a === 'function' ? a(w, level) : a;
};
// Nothing you can do to it yourself, but it still reacts to other things.
export const indirect = (level, w, id) => !!items[id].on && !verbs(level, w, id).length;
export const cost = move => { const [id, verb] = move.split('.'); return items[id].verbs.find(v => v.id === verb).cost || 1; };

export const begin = level => Object.fromEntries(level.items.map(id => [id, { ...items[id].start, ...level.start?.[id] }]));

// Do one thing, let the consequences ripple, and report what happened.
export function act(level, world, move) {
  const w = structuredClone(world), notes = [];
  const [id, verb] = move.split('.');
  const note = t => notes.push(t);
  const emit = (...events) => events.forEach(e => Object.keys(w).forEach(i => items[i].on?.[e]?.(w, note, emit)));
  verbs(level, w, id).find(v => v.id === verb).do(w, note, emit);
  return { world: w, notes: [...new Set(notes)] };
}

// Play a list of moves from the start.
export const replay = (level, moves) => moves.reduce((r, m) => act(level, r.world, m), { world: begin(level), notes: [] });

export const looks = w => Object.fromEntries(Object.keys(w).map(id => [id, items[id].look(w[id], w)]));

// Until the job is done, a secret ending is just another story that falls apart:
// Crumb stops before the twist, and gives nothing away.
export function spoil(r) {
  const before = r.steps.at(-2), { at, staged } = r.steps.at(-1);
  const last = { text: 'No, no. That cannot be right. I am missing something.', at, to: [], stage: 0, clear: null, staged,
    points: before?.points || {}, cleared: before?.cleared || [] };
  return { ...r, steps: [...r.steps.slice(0, -1), last], verdict: 'nobody', secret: null, breaker: r.steps.length - 1 };
}

// Crumb retells the evening in order. A level's story calls say() for each step
// and returns a verdict, or 'secret:id' for another story that also holds together. If that is not the target, the last thing she said is
// what broke the story. Small oddities do not stop her, but she counts them.
export function retell(level, w) {
  const steps = [], points = Object.fromEntries(level.suspects.map(s => [s.id, 0])), cleared = [];
  let doubt = 0;
  const say = (text, at, { to = [], n = 3, stage = 0, clear = null } = {}) => {
    to.forEach(id => { points[id] += n; });
    doubt += stage;
    if (clear) cleared.push(clear);
    steps.push({ text, at: [at], to, stage, clear, points: { ...points }, cleared: [...cleared], staged: doubt });
  };
  let verdict;
  if (w.clock?.time >= level.found) {
    say(`It is ${clock(level.found)}. The cocoa has arrived, and so have I. And who might you be?`, 'clock');
    verdict = 'caught';
  } else {
    // When the candle went out, which is how Crumb tells the time of death.
    const out = !w.candle || w.candle.lit ? null : level.litAt + w.candle.burnt * 15;
    verdict = level.story(w, say, out);
    if (level.stagedLimit && doubt >= level.stagedLimit) verdict = verdict === level.target ? 'staged' : verdict;
  }
  const won = verdict === level.target, secret = verdict.startsWith('secret:') ? verdict.slice(7) : null;
  return { steps, verdict, staged: doubt, framed: false, won, secret, breaker: won || secret ? -1 : steps.length - 1 };
}
