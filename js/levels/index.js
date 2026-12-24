import { pell } from './pell.js';

// In playing order. Job 1 is the tutorial. After it, each job turns on one
// realisation (the "aha") that uses a familiar rule the wrong way round.
// test/engine.test.js proves that the aha is the only way through.
export default [
  pell({
    id: 'ambrose', title: 'A sticky end', victim: 'Ambrose', target: 'victor',
    aha: 'Hide the truth, move the time, and stop before it looks tidy.',
    actions: 6, bag: 2, proof: 5, lead: 5, stagedLimit: 4, fee: 5000,
    brief: ['Marmalade tycoon Ambrose Pell has been struck down by his own Lifetime Achievement in Marmalade award.',
      'His niece Odette did it, and is paying you to make it Victor Lamb’s fault.'],
    win: 'Victor is led away. Odette pays {fee}, asks if you do weddings, and mentions an aunt.',
    room: { glasses: 'lipstick clean two', ashtray: 'empty cigar', window: 'shut inside outside', phone: 'intact left right',
      ledger: 'shelf desk dusted', diary: 'blank victor', trophy: 'cream wiped', rug: 'clean mud', hankie: 'none vl', clock: 't840 t915 t945 ticking' },
  }),
  pell({
    id: 'cordelia', title: 'Nobody else', victim: 'Cordelia', target: 'bram',
    aha: 'At nine exactly, both alibis hold. You convict Bram by clearing everyone else.',
    actions: 5, bag: 1, proof: 5, lead: 5, stagedLimit: 3, fee: 6000,
    brief: ['Aunt Cordelia Pell is dead in the same study, felled by the same marmalade award. Victor, out on bail, had popped in earlier for a cigar.',
      'Odette suggests Bram, the gardener. He has never been in this room, and there is precious little to say he has.'],
    win: 'Bram goes quietly, having already prepared a statement about hedges. Odette pays {fee}. She has a cousin.',
    room: { glasses: 'lipstick clean two', ashtray: 'cigar empty', window: 'shut inside outside', phone: 'intact left right',
      trophy: 'cream wiped', rug: 'clean mud', clock: 't840 t900 t915 ticking' },
  }),
  pell({
    id: 'rupert', title: 'Too much help', victim: 'Rupert', target: 'victor',
    aha: 'The handkerchief only makes sense on an unwiped weapon, so put your client’s hand cream back on it.',
    actions: 3, bag: 0, proof: 6, lead: 4, stagedLimit: 3, fee: 8000,
    brief: ['Cousin Rupert Pell is dead. Same study, same award to the head. This time Odette wiped the weapon and framed Victor herself.',
      'She is very proud of it. She has used everything, and Rupert will not let go of the handkerchief.'],
    win: 'Crumb finds just enough, and not a thing more. Odette pays {fee} and says she loosened it for you.',
    room: { hankie: 'vl', diary: 'victor blank', ashtray: 'cigar empty', ledger: 'desk shelf', trophy: 'wiped cream', clock: 't840 t915 ticking' },
  }),
  pell({
    id: 'barnaby', title: 'The understudy', victim: 'Barnaby', target: 'victor',
    aha: 'Frame your own client so badly that Crumb goes looking for whoever framed her.',
    actions: 4, bag: 2, proof: 7, lead: 5, stagedLimit: 4, fee: 12000,
    brief: ['Uncle Barnaby Pell, the last of them, has met the marmalade award. Crumb now hangs her coat in this study, and trusts nothing she finds in it.',
      '“It must be Victor,” says Odette. “Though frankly, at this point, I would rather look framed than guilty.”'],
    win: 'Victor is arrested for framing Odette, who did it. She pays {fee}. There are no Pells left, she says, and looks at you for slightly too long.',
    room: { glasses: 'lipstick clean two', ashtray: 'empty cigar', phone: 'intact left right', ledger: 'shelf desk',
      diary: 'blank victor odette', trophy: 'cream wiped', rug: 'clean mud', hankie: 'none vl op', clock: 't840 t915 ticking' },
  }),
];
