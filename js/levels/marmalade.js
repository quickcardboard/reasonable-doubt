// Job 1. The first option of each object is how the client left the room.
// Options are plain facts; engine.js decides what they mean.
export default {
  id: 'marmalade',
  title: 'A sticky end',
  target: 'victor',
  client: 'odette',
  actions: 6,
  bag: 2,
  proof: 5,
  lead: 5,
  stagedLimit: 4,
  foundAt: 9 * 60 + 30,
  fee: 5000,
  brief: [
    'Marmalade tycoon Ambrose Pell has been struck down by his own Lifetime Achievement in Marmalade award.',
    'His niece Odette did it, and is paying you to make it Victor Lamb’s fault.',
  ],
  suspects: [
    { id: 'victor', name: 'Victor', full: 'Victor Lamb', role: 'Business partner', tag: 'Your target', hand: 'left', welcome: true,
      alibi: { from: 0, to: 9 * 60, say: 'Victor was judging a jam contest until nine. He made a child cry. He is cleared.' },
      facts: ['Left-handed', 'Smokes cigars', 'Owes Ambrose a fortune', 'Judging a jam contest until 9:00'],
      note: 'He borrowed the money to save a donkey sanctuary. You did not need to know that.' },
    { id: 'odette', name: 'Odette', full: 'Odette Pell', role: 'Niece', tag: 'Your client', hand: 'right', welcome: true,
      alibi: { from: 9 * 60, to: 24 * 60, say: 'Odette was at the opera from nine. Four hundred people asked her to stop humming. She is cleared.' },
      facts: ['Right-handed', 'Plum lipstick', 'Orange blossom hand cream', 'At the opera from 9:00'],
      note: 'Inherits everything. Did, in fact, do it.' },
    { id: 'bram', name: 'Bram', full: 'Bram Thistle', role: 'Gardener', tag: 'Bystander', hand: 'right', welcome: false,
      alibi: { from: 9 * 60 + 30, to: 24 * 60, say: 'Bram was in the pub by half past nine. He is cleared.' },
      facts: ['Right-handed', 'Muddy boots', 'Never invited indoors', 'At the pub from 9:30'],
      note: 'Ambrose once called his hedges “adequate”. He has not forgotten.' },
  ],
  objects: [
    { id: 'glasses', name: 'Sherry glass', options: [
      { id: 'lipstick', label: 'Leave the lipstick on it', trace: 'odette', noun: 'the lipstick',
        say: 'Plum lipstick on the glass. Either Ambrose had a secret, or Odette had a sherry.' },
      { id: 'clean', label: 'Wipe the glass', cost: 1 },
      { id: 'two', label: 'Set out two clean glasses', cost: 1, guest: true,
        say: 'Two glasses. He poured a drink for his killer. Lovely manners, poor judgement.' } ] },
    { id: 'ashtray', name: 'Ashtray', options: [
      { id: 'empty', label: 'Leave it empty' },
      { id: 'cigar', label: 'Plant Victor’s cigar', cost: 1, bag: 1, trace: 'victor', noun: 'the cigar',
        say: 'A cigar stub. Ambrose was allergic to smoke, and to joy. Victor smokes these.' } ] },
    { id: 'window', name: 'Window', options: [
      { id: 'shut', label: 'Leave it shut' },
      { id: 'inside', label: 'Smash it from in here', cost: 1, entry: 'fake',
        say: 'The glass is all on the lawn. This window was broken from inside. How theatrical.' },
      { id: 'outside', label: 'Climb out, smash it inwards', cost: 2, entry: 'forced',
        say: 'Glass on the carpet. Somebody broke in, which rather suggests nobody let them in.' } ] },
    { id: 'phone', name: 'Telephone', options: [
      { id: 'intact', label: 'Leave the cord alone' },
      { id: 'left', label: 'Cut it with left-handed scissors', cost: 1, bag: 1, hand: 'left',
        say: 'The cord was cut left-handed. I am told there is a shop.' },
      { id: 'right', label: 'Cut it with ordinary scissors', cost: 1, hand: 'right',
        say: 'The cord was cut right-handed. That narrows it down to nearly everyone.' } ] },
    { id: 'ledger', name: 'Ledger', options: [
      { id: 'shelf', label: 'Leave it on the shelf' },
      { id: 'desk', label: 'Open it at Victor’s debts', cost: 1, motive: 'victor', moved: true,
        say: 'The ledger is open at Victor’s debts. The number has its own page.',
        movedSay: 'There is a ledger-shaped gap in the dust. Somebody wanted this found.' },
      { id: 'dusted', label: 'Open it, then dust the shelf', cost: 2, motive: 'victor',
        say: 'The ledger is open at Victor’s debts. The number has its own page.' } ] },
    { id: 'diary', name: 'Diary', options: [
      { id: 'blank', label: 'Leave tonight blank' },
      { id: 'victor', label: 'Write “Victor, 9 sharp”', cost: 1, motive: 'victor', signed: true,
        say: 'Tonight’s diary: “Victor, 9 sharp.” Ambrose dotted the i with a tiny orange.' } ] },
    { id: 'trophy', name: 'Marmalade award', options: [
      { id: 'cream', label: 'Leave the hand cream on it', trace: 'odette', weight: 3, noun: 'the hand cream',
        say: 'The award smells of orange blossom hand cream. Odette’s brand. Also, of marmalade.' },
      { id: 'wiped', label: 'Wipe it down', cost: 1, wiped: true } ] },
    { id: 'rug', name: 'Rug', options: [
      { id: 'clean', label: 'Leave it clean' },
      { id: 'mud', label: 'Stamp about in Bram’s boots', cost: 1, bag: 1, trace: 'bram', noun: 'the mud',
        say: 'Muddy boot prints. Size eleven, with a trace of begonia. The gardener.' } ] },
    { id: 'hankie', name: 'Victim’s hand', options: [
      { id: 'none', label: 'Leave it empty' },
      { id: 'vl', label: 'Tuck in a “V.L.” handkerchief', cost: 1, bag: 1, trace: 'victor', weight: 3, noun: 'the handkerchief', signed: true,
        say: 'A handkerchief marked V.L. in the victim’s hand. Nobody ever drops an unmarked one.' } ] },
    { id: 'clock', name: 'Wall clock', options: [
      { id: 't840', label: 'Leave it stopped at 8:40', time: 520, say: 'The clock stopped at 8:40, when it was hit by flying marmalade.' },
      { id: 't915', label: 'Stop it at 9:15', cost: 1, time: 555, say: 'The clock stopped at 9:15, when it was hit by flying marmalade.' },
      { id: 't945', label: 'Stop it at 9:45', cost: 1, time: 585, say: '' },
      { id: 'ticking', label: 'Get it ticking again', cost: 1, moved: true,
        movedSay: 'The clock is covered in marmalade and keeping perfect time. Someone has rewound it.' } ] },
  ],
  lines: {
    noTime: 'The clock is still ticking. No time of death, so I cannot clear anyone.',
    late: 'The clock stopped at 9:45. The cocoa arrived, and the screaming began, at 9:30. This clock is lying.',
    guestBurglar: 'He poured his burglar a sherry? No. One of these clues is a performance.',
    wipedSigned: 'The killer carefully wiped the weapon, then left a name behind? Pull the other one.',
    twoNames: 'His name in the diary and his initials in the victim’s hand. Did he leave a business card, too?',
    perfect: 'In my experience, evidence is rarely this well organised.',
  },
};
