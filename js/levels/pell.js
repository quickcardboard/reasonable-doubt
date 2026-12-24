// The Pell household: the cast and every clue the study can hold.
// Levels choose from these. {v} becomes the name of tonight's victim.
export const suspects = [
  { id: 'victor', name: 'Victor', full: 'Victor Lamb', role: 'Business partner', hand: 'left', welcome: true,
    alibi: { from: 0, to: 540, say: 'Victor was judging a jam contest until nine. He made a child cry. He is cleared.' },
    facts: ['Left-handed', 'Smokes cigars', 'Owes the Pells a fortune', 'Judging a jam contest up to and including 9:00'],
    note: 'He borrowed the money to save a donkey sanctuary. You did not need to know that.' },
  { id: 'odette', name: 'Odette', full: 'Odette Pell', role: 'Niece', hand: 'right', welcome: true,
    alibi: { from: 540, to: 1440, say: 'Odette was at the opera from nine. Four hundred people asked her to stop humming. She is cleared.' },
    facts: ['Right-handed', 'Plum lipstick', 'Orange blossom hand cream', 'At the opera from 9:00 onwards'],
    note: 'Stands to inherit everything.' },
  { id: 'bram', name: 'Bram', full: 'Bram Thistle', role: 'Gardener', hand: 'right', welcome: false,
    alibi: { from: 570, to: 1440, say: 'Bram was in the pub by half past nine. He is cleared.' },
    facts: ['Right-handed', 'Muddy boots', 'Never once invited indoors', 'At the pub from 9:30 onwards'],
    note: 'A Pell once called his hedges “adequate”. He has not forgotten.' },
];

// Shown beside the options, so nobody has to remember a suspect's file.
const facts = {
  clock: 'Alibis: Victor up to and including 9:00. Odette from 9:00 onwards. Bram from 9:30 onwards. The body was found at 9:30.',
  phone: 'Victor is left-handed. Odette and Bram are right-handed.',
  window: 'Victor and Odette are always welcome here. Bram never is.',
  glasses: 'Victor and Odette are always welcome here. Bram never is.',
};

const debts = 'The ledger is open at Victor’s debts. The number has its own page.';
const stopped = t => `The clock stopped at ${t}, when it was hit by flying marmalade.`;
const catalog = {
  glasses: ['Sherry glasses', {
    lipstick: { label: 'Put lipstick on the glass', trace: 'odette', noun: 'the lipstick', say: 'Plum lipstick on the glass. Either {v} had a secret, or Odette had a sherry.' },
    clean: { label: 'Leave one clean glass' },
    two: { label: 'Set out two clean glasses', guest: true, say: 'Two glasses. {v} poured the killer a drink. Lovely manners, poor judgement.' } }],
  ashtray: ['Ashtray', {
    empty: { label: 'Empty it' },
    cigar: { label: 'Plant Victor’s cigar', bag: 1, trace: 'victor', noun: 'the cigar', say: 'A cigar stub. {v} was allergic to smoke, and to joy. Victor smokes these.' } }],
  window: ['Window', {
    shut: { label: 'Leave it shut' },
    inside: { label: 'Smash it from in here', entry: 'fake', say: 'The glass is all on the lawn. This window was broken from inside. How theatrical.' },
    outside: { label: 'Climb out, smash it inwards', cost: 2, entry: 'forced', say: 'Glass on the carpet. Somebody broke in, which rather suggests nobody let them in.' } }],
  phone: ['Telephone', {
    intact: { label: 'Leave the cord alone' },
    left: { label: 'Cut it with left-handed scissors', bag: 1, hand: 'left', say: 'The cord was cut left-handed. I am told there is a shop.' },
    right: { label: 'Cut it with ordinary scissors', hand: 'right', say: 'The cord was cut right-handed. That narrows it down to nearly everyone.' } }],
  ledger: ['Ledger', {
    shelf: { label: 'Put it on the shelf' },
    desk: { label: 'Open it at Victor’s debts', motive: 'victor', moved: true, say: debts, movedSay: 'There is a ledger-shaped gap in the dust. Somebody wanted this found.' },
    dusted: { label: 'Open it, then dust the shelf', cost: 2, motive: 'victor', say: debts } }],
  diary: ['Diary', {
    blank: { label: 'Rub tonight’s entry out' },
    odette: { label: 'Write “Odette, tonight”', motive: 'odette', signed: true, say: 'Tonight’s diary: “Odette, tonight.” {v} dotted the i with a tiny orange.' },
    victor: { label: 'Write “Victor, 9 sharp”', motive: 'victor', signed: true, say: 'Tonight’s diary: “Victor, 9 sharp.” {v} dotted the i with a tiny orange.' } }],
  trophy: ['The murder weapon', {
    cream: { label: 'Smear Odette’s hand cream on it', trace: 'odette', weight: 3, noun: 'the hand cream', say: 'The murder weapon: one marmalade award, smeared with orange blossom hand cream. Odette’s brand.' },
    wiped: { label: 'Wipe it clean', wiped: true, say: 'The murder weapon: one marmalade award, wiped spotless. A careful killer, then.' } }],
  rug: ['Rug', {
    clean: { label: 'Leave it clean' },
    mud: { label: 'Stamp about in Bram’s boots', bag: 1, trace: 'bram', noun: 'the mud', say: 'Muddy boot prints. Size eleven, with a trace of begonia. The gardener.' } }],
  hankie: ['Victim’s hand', {
    none: { label: 'Take the handkerchief' },
    op: { label: 'Tuck in an “O.P.” handkerchief', bag: 1, trace: 'odette', weight: 3, noun: 'the handkerchief', signed: true, say: 'A handkerchief marked O.P. in the victim’s hand. Embroidered, in case I missed it.' },
    vl: { label: 'Tuck in a “V.L.” handkerchief', bag: 1, trace: 'victor', weight: 3, noun: 'the handkerchief', signed: true, say: 'A handkerchief marked V.L. in the victim’s hand. Nobody ever drops an unmarked one.' } }],
  clock: ['Wall clock', {
    t840: { label: 'Stop it at 8:40', time: 520, say: stopped('8:40') },
    t900: { label: 'Stop it at 9:00', time: 540, say: stopped('9:00') },
    t915: { label: 'Stop it at 9:15', time: 555, say: stopped('9:15') },
    t945: { label: 'Stop it at 9:45', time: 585 },
    ticking: { label: 'Get it ticking again', moved: true, movedSay: 'The clock is cracked, sticky and keeping perfect time. Someone has rewound it.' } }],
};

const lines = {
  noTime: 'The clock is still ticking. No time of death, so I cannot clear anyone.',
  late: 'The clock stopped at 9:45. The cocoa arrived, and the screaming began, at 9:30. This clock is lying.',
  guestBurglar: '{v} poured a burglar a sherry? No. One of these clues is a performance.',
  wipedSigned: 'The killer carefully wiped the award, then left a monogrammed handkerchief? Pull the other one.',
  twoNames: 'A name in the diary and initials in the victim’s hand. Did they leave a business card, too?',
  perfect: 'In my experience, evidence is rarely this well organised.',
};

// room: { object: 'first second third' }. The first is how the client left it,
// which is always free. Anything else costs 1 action unless the clue says more.
export function pell({ room, ...level }) {
  const fill = x => Object.fromEntries(Object.entries(x).map(([k, v]) =>
    [k, typeof v === 'string' ? v.replaceAll('{v}', level.victim) : v]));
  return {
    client: 'odette', foundAt: 570, bag: 0, ...level, suspects, lines: fill(lines),
    objects: Object.entries(room).map(([id, ids]) => ({ id, name: catalog[id][0], fact: facts[id],
      options: ids.split(' ').map((o, i) => ({ cost: 1, ...fill(catalog[id][1][o]), id: o,
        ...(i ? {} : { cost: 0, bag: 0, label: ids.includes(' ') ? 'Leave it as it is' : 'Clenched tight. It is not coming out' }) })) })),
  };
}
