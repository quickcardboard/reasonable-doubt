import { pell } from './pell.js';
import { kitchens } from './kitchen.js';
import { theatres } from './theatre.js';
import { storms } from './storm.js';
import { ships } from './ship.js';

// A setting is one room and one cast, reused for several jobs. Jobs in a setting
// never depend on each other: every brief stands alone, and `key` names the
// rules shown on screen because this job turns on them. The "aha" is seeing how
// to use a rule, never finding out that it exists.
// test/engine.test.js proves that each aha is the only way through.
const study = [
  pell({
    id: 'ambrose', title: 'A sticky end', victim: 'Ambrose', target: 'victor',
    key: ['alibi', 'perfect'], tease: 'Clean up, then point the finger.',
    aha: 'Hide the truth, move the time, and stop before it looks tidy.',
    actions: 6, bag: 2, proof: 5, lead: 5, stagedLimit: 4, fee: 5000,
    brief: ['Marmalade tycoon Ambrose Pell has been struck down by his own Lifetime Achievement in Marmalade award.',
      'His niece Odette did it, and is paying you to make it Victor Lamb’s fault.'],
    win: 'Victor is led away. Odette pays {fee} and asks if you do weddings.',
    room: { glasses: 'lipstick clean two', ashtray: 'empty cigar', window: 'shut inside outside', phone: 'intact left right',
      ledger: 'shelf desk dusted', diary: 'blank victor', trophy: 'cream wiped', rug: 'clean mud', hankie: 'none vl', clock: 't840 t915 t945 ticking' },
  }),
  pell({
    id: 'cordelia', title: 'Nobody else', victim: 'Cordelia', target: 'bram',
    key: ['last'], tease: 'Convict a man who was never there.',
    aha: 'At nine exactly, both alibis hold. You convict Bram by clearing everyone else.',
    actions: 5, bag: 1, proof: 5, lead: 5, stagedLimit: 3, fee: 6000,
    brief: ['Aunt Cordelia Pell has been struck down with a marmalade award. Her niece Odette did it.',
      'Odette wants Bram the gardener blamed. He has never been in this room, and there is precious little to say he has.'],
    win: 'Bram goes quietly, having already prepared a statement about hedges. Odette pays {fee}. She sends the hedges a card.',
    room: { glasses: 'lipstick clean two', ashtray: 'cigar empty', window: 'shut inside outside', phone: 'intact left right',
      trophy: 'cream wiped', rug: 'clean mud', clock: 't840 t900 t915 ticking' },
  }),
  pell({
    id: 'rupert', title: 'Too much help', victim: 'Rupert', target: 'victor',
    key: ['wiped', 'perfect'], tease: 'Your client has been helping.',
    aha: 'The handkerchief only makes sense on an unwiped weapon, so put your client’s hand cream back on it.',
    actions: 3, bag: 0, proof: 6, lead: 4, stagedLimit: 3, fee: 8000,
    brief: ['Cousin Rupert Pell has been struck down with a marmalade award. Odette did it, wiped the weapon, and framed Victor herself.',
      'She has used everything, and it looks ridiculous. Rupert will not let go of the handkerchief.'],
    win: 'Crumb finds just enough, and not a thing more. Odette pays {fee} and says she loosened it for you.',
    room: { hankie: 'vl', diary: 'victor blank', ashtray: 'cigar empty', ledger: 'desk shelf', trophy: 'wiped cream', clock: 't840 t915 ticking' },
  }),
  pell({
    id: 'barnaby', title: 'The understudy', victim: 'Barnaby', target: 'victor',
    key: ['framer'], tease: 'Crumb smells a frame-up. Let her.',
    aha: 'Frame your own client so badly that Crumb goes looking for whoever framed her.',
    actions: 4, bag: 2, proof: 7, lead: 5, stagedLimit: 4, fee: 12000,
    brief: ['Uncle Barnaby Pell has been struck down with a marmalade award. His niece Odette did it, and wants Victor blamed.',
      '“Crumb always suspects a frame-up,” says Odette. “Frankly, I would rather look framed than guilty.”'],
    win: 'Victor is arrested for framing Odette, who did it. She pays {fee}. Then she looks at you for slightly too long.',
    room: { glasses: 'lipstick clean two', ashtray: 'empty cigar', phone: 'intact left right', ledger: 'shelf desk',
      diary: 'blank victor odette', trophy: 'cream wiped', rug: 'clean mud', hankie: 'none vl op', clock: 't840 t915 ticking' },
  }),
];

export default [
  { id: 'kitchen', name: 'Kitchen', blurb: 'Start here. Things in a room affect each other, and one of them is a cat.', jobs: kitchens },
  { id: 'theatre', name: 'Theatre', blurb: 'Whatever goes up must come down, and the order you do things in matters.', jobs: theatres },
  { id: 'storm', name: 'Storm', blurb: 'Trickier. A storm gets into everything, and the order you do things in matters. Play these in any order.', jobs: storms },
  { id: 'ship', name: 'Ship', blurb: 'Trickier. You can lean the whole ship, and everything in it slides. Play these in any order.', jobs: ships },
];

// Not on the menu for now: these jobs use the original rules. To bring them
// back, add this to the list above.
export const hidden = [
  { id: 'study', name: 'Study', blurb: 'One room, one family, many regrettable evenings. These use the original rules. Play them in any order.', jobs: study },
];
