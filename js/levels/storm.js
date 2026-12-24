import { suspects } from './pell.js';
import { clock, items } from '../world.js';

// Jobs on the physical core (world.js). Each uses the same items, and turns on
// a different way for them to affect each other (the "aha").
const job = level => ({
  world: true, client: 'odette', litAt: 525, found: 570,
  how: 'Crumb retells the evening, and stops at the first thing that does not fit.',
  ...level,
  suspects: suspects.map(s => ({ ...s, facts: level.files[s.id] })),
  // The second option only says "this can change"; world.js decides how.
  objects: level.items.map(id => ({ id, name: items[id].name, options: [{ id: items[id].look({ ...items[id].start, ...level.start?.[id] }) }, {}] })),
});
const odette = ['Your client. She did it', 'Orange blossom hand cream', 'Hums opera, constantly'];
const burning = say => say('The candle is still burning, so it cannot tell me when this happened. And if I have no time, I have no case.', 'candle');
const struck = say => say('This award has been struck by lightning. I cannot arrest the weather. Good night.', 'trophy');
// Odette's hand cream, on the weapon or on the curtain.
const cream = (w, say, name) => {
  if (w.trophy.cream) say(`But the murder weapon, this marmalade award, is covered in orange blossom hand cream. ${name} does not moisturise. Odette does.`, 'trophy', { to: ['odette'], n: 9 });
  else if (w.trophy.curtain) say(`But somebody wiped orange blossom hand cream on the curtain. ${name} does not moisturise. Odette does.`, 'window', { to: ['odette'], n: 9 });
  return w.trophy.cream || w.trophy.curtain;
};

export const storms = [
  job({
    id: 'storm', title: 'Any port in a storm', tease: 'The parrot saw everything.',
    aha: 'One open window does four jobs, if everything is in place before you open it.',
    victim: 'Septimus', target: 'bram', actions: 6, stagedLimit: 2, fee: 7000,
    brief: ['It is 8:45. Great-uncle Septimus Pell has just been struck down with a marmalade award. His niece Odette did it, and the parrot saw.',
      'Make it look as if Bram the gardener climbed in from the garden after 9:00. Before that, he was with the vicar. The cocoa arrives at 9:30.'],
    goal: 'Make it look as if Bram climbed in from the garden after 9:00.',
    win: 'Bram goes quietly, having already prepared a statement about hedges. Odette pays {fee}. The parrot is asked to consider its position.',
    files: { victor: ['Judging a jam contest all evening', 'Nothing to do with this, for once'], odette: [...odette, 'Plum lipstick'],
      bram: ['In the greenhouse with the vicar until 9:00', 'Nobody has seen him since', 'You have borrowed his boots'] },
    items: ['clock', 'window', 'candle', 'rug', 'glasses', 'parrot', 'trophy'],
    without: ['parrot.hall', 'window.slam'],
    furniture: { phone: null, ashtray: null },
    secrets: [
      { id: 'truth', title: 'The truth', hint: 'Hide nothing. Crumb can solve this one herself, if she knows what time it happened.', text: 'Crumb solves the crime, because you let her. Odette is led away, still humming. It is the only honest night’s work you have ever done, and it pays nothing.' },
      { id: 'god', title: 'An act of God', hint: 'It is not wise to leave metal in an open window during a storm. Not for long, anyway.', text: 'Septimus was holding his award up to admire it, Crumb decides, when the heavens disagreed. Nobody is arrested. Odette pays half, and starts going to church.' },
    ],
    story(w, say, out) {
      if (w.trophy.struck) {
        say('This award has been struck by lightning. It is still warm.', 'trophy');
        say('An open window, a violent storm, and a man fond of holding his trophy aloft. There is no murderer here. Only weather.', 'window');
        return 'secret:god';
      }
      if (!out) { burning(say); return 'nobody'; }
      if (!w.rug.wet && !w.rug.prints && w.trophy.cream && w.glasses.lipstick && w.parrot.says === 'Odette, no!') {
        say('Nobody came in from outside. The rug is dry. So it was somebody already in the house.', 'rug');
        say('Plum lipstick on the glass, orange blossom hand cream on the weapon.', 'trophy', { to: ['odette'], n: 6 });
        say('And the parrot says “Odette, no!” I must say, this is the most cooperative crime scene I have ever attended.', 'parrot', { to: ['odette'] });
        return 'secret:truth';
      }
      if (out <= 540) { say(`The candle went out at ${clock(out)}. Bram was in the greenhouse with the vicar until nine, admiring a marrow. It was not him.`, 'candle', { clear: 'bram' }); return 'nobody'; }
      say(`The candle has burnt down to ${clock(out)}. So that is when it happened.`, 'candle');
      if (!w.rug.wet && !w.rug.prints) { say('But the rug is bone dry. Nobody came in from the garden tonight.', 'rug'); return 'nobody'; }
      if (w.window.open) say('The window is wide open and the rug is soaked. Somebody climbed in from the garden.', 'window');
      else say('The rain has been in, yet the window is shut. A burglar who closes up after himself. How considerate.', 'window', { stage: 1 });
      if (!w.rug.prints) { say('But a wet rug, and not a single footprint on it? Then nobody climbed in. Somebody merely opened a window.', 'rug'); return 'nobody'; }
      say('Size eleven boots, straight from the flowerbed, with a trace of begonia. Hello, Bram.', 'rug', { to: ['bram'], n: 6 });
      if (cream(w, say, 'Bram')) return 'odette';
      say('The award has been rained on. Not a trace left on it. Everything else points to Bram.', 'trophy', { to: ['bram'], n: 3 });
      if (w.parrot.says === 'Odette, no!') { say('And the parrot says… “Odette, no!” Well. That is rather specific.', 'parrot', { to: ['odette'], n: 9 }); return 'odette'; }
      if (w.parrot.says === 'Bram!') say('The parrot keeps saying “Bram!” in a voice I do not recognise. Who taught it that tonight?', 'parrot', { stage: 1 });
      else say('The parrot will only say “Boom!” The one witness, and it was listening to the weather.', 'parrot');
      if (w.glasses.lipstick) say('Plum lipstick on the glass. Odette was here for a sherry, then. I shall remember that.', 'glasses', { stage: 1 });
      return 'bram';
    },
  }),

  job({
    id: 'witness', title: 'A reliable witness', tease: 'For once, the parrot is on your side.',
    aha: 'Only the storm can wash the award, but thunder ruins the witness. Take the parrot out just before, and bring it straight back.',
    victim: 'Cordelia', target: 'victor', actions: 6, fee: 8000,
    brief: ['It is 8:45. Aunt Cordelia Pell has just been struck down with a marmalade award. Her niece Odette did it, very quietly.',
      'The parrot slept through it. It still says “Victor, stop!” from an argument this afternoon. Make that the last word on the matter. Victor has an alibi until 9:00.'],
    goal: 'Blame Victor, after 9:00. The parrot already does.',
    win: 'Victor is convicted on the evidence of a parrot. Odette pays {fee}. The parrot asks for a biscuit, in Victor’s voice.',
    files: { victor: ['Judging a jam contest up to and including 9:00', 'In tonight’s diary, for nine sharp', 'Argued with Cordelia this afternoon'], odette: [...odette, 'Waiting out in the hall'],
      bram: ['At the pub all evening'] },
    items: ['clock', 'window', 'candle', 'parrot', 'trophy'],
    start: { parrot: { says: 'Victor, stop!' } },
    without: ['parrot.shout'],
    about: { parrot: 'It repeats the last loud thing it heard. Odette is out in the hall, humming.' },
    furniture: { phone: null, ashtray: null, diary: 'victor' },
    secrets: [
      { id: 'flown', title: 'A flight risk', hint: 'What would you think, if the witness left by the window?', text: 'The parrot is wanted in four counties. It is still in the hall. Nobody thinks to look there, and Odette pays you to keep quiet.' },
      { id: 'encore', title: 'An encore', hint: 'The parrot is a quick study, given time in the right company.', text: 'Odette is convicted by her own humming, performed by a parrot. The reviews are excellent. There is no fee.' },
    ],
    story(w, say, out) {
      if (w.trophy.struck) { struck(say); return 'nobody'; }
      if (!out) { burning(say); return 'nobody'; }
      if (out <= 540) { say(`The candle went out at ${clock(out)}. Victor was still judging jam. He made a child cry at nine exactly. It was not him.`, 'candle', { clear: 'victor' }); return 'nobody'; }
      say(`The candle has burnt down to ${clock(out)}. And the diary says “Victor, 9 sharp.”`, 'candle', { to: ['victor'] });
      if (cream(w, say, 'Victor')) return 'odette';
      say('The award has been rinsed by the rain. No help there. If only there were a witness.', 'trophy');
      if (w.parrot.hall && w.window.open) {
        say('Hello. An empty perch, a few feathers, and a wide open window.', 'parrot');
        say('The only witness has fled the scene. Innocent birds do not run. I want every parrot in the county brought in for questioning.', 'window');
        return 'secret:flown';
      }
      if (w.parrot.hall) { say('There is an empty perch, and the parrot is out in the hall. Who sends the only witness out of the room?', 'parrot'); return 'nobody'; }
      if (w.parrot.says === 'Tra la la!') { say('The parrot is humming opera. Rather well. Now, who do we know who hums opera?', 'parrot', { to: ['odette'], n: 9 }); return 'secret:encore'; }
      if (w.parrot.says !== 'Victor, stop!') { say(`The parrot says “${w.parrot.says}” So Victor was expected, but nobody can tell me that he came.`, 'parrot'); return 'nobody'; }
      say('And the parrot says “Victor, stop!” in Cordelia’s own voice. Thank you. No further questions.', 'parrot', { to: ['victor'], n: 6 });
      return 'victor';
    },
  }),

  job({
    id: 'oldnews', title: 'Old news', tease: 'It has to have happened already.',
    aha: 'Fresh clues are too fresh. Let the storm in briefly, then shut it out and give the evidence time to age.',
    victim: 'Rupert', target: 'bram', actions: 6, fee: 9000, found: 585,
    brief: ['It is 9:00. Cousin Rupert Pell has just been struck down with a marmalade award. Odette did it. The candle went out earlier, at 8:45.',
      'Make it look as if Bram climbed in from the garden back then. As of now he is at the pub, with witnesses. The cocoa arrives at 9:45.'],
    goal: 'Make it look as if Bram climbed in from the garden at 8:45.',
    win: 'Bram is collected from the pub, mid-verse. Odette pays {fee} and says you have a gift for history.',
    files: { victor: ['Judging a jam contest all evening'], odette, bram: ['Alone in the garden until 9:00', 'At the pub from 9:00 onwards, singing', 'You have borrowed his boots'] },
    items: ['clock', 'window', 'candle', 'rug', 'trophy'],
    start: { clock: { time: 540 }, candle: { lit: false, burnt: 0 } },
    without: ['window.slam'],
    furniture: { ashtray: null },
    secrets: [
      { id: 'slip', title: 'An accident at home', hint: 'Perhaps nobody came in at all. Perhaps it was the rug.', text: 'Rupert’s death is blamed on soft furnishings. Odette pays half, and the rug is taken away for everyone’s safety.' },
      { id: 'boots', title: 'If the boot fits', hint: 'Bram is at the pub. So who is in his boots?', text: 'You are arrested in Bram’s boots, which are two sizes too big. You do not get far.' },
    ],
    story(w, say, out) {
      if (w.trophy.struck) { struck(say); return 'nobody'; }
      if (!out) { burning(say); return 'nobody'; }
      if (out >= 540 && w.rug.prints && w.rug.wet) {
        say(`The candle went out at ${clock(out)}. By then Bram was at the pub, singing.`, 'candle', { clear: 'bram' });
        say('Yet here are his boot prints, still wet. So somebody else is walking about in Bram’s boots.', 'rug');
        say('Those are very large boots you are wearing. For a guest.', 'rug');
        return 'secret:boots';
      }
      if (out >= 540) { say(`The candle went out at ${clock(out)}. By then Bram was at the pub, singing. Everybody remembers. Everybody wishes they did not.`, 'candle', { clear: 'bram' }); return 'nobody'; }
      say(`The candle went out at ${clock(out)}. It is ${clock(w.clock.time)} now. So this is old news.`, 'candle');
      if (!w.rug.wet && !w.rug.prints) { say('But there is not a mark on the rug. Nobody came in from the garden tonight.', 'rug'); return 'nobody'; }
      if (!w.rug.prints && !w.trophy.cream && !w.trophy.curtain && w.trophy.at === 'floor') {
        say('The rug is soaking wet, and there is not a single footprint on it. So nobody else was here.', 'rug');
        say('A wet rug, and a large metal award standing exactly where a head would land. Oh, Rupert. You slipped.', 'trophy');
        return 'secret:slip';
      }
      if (!w.rug.prints) { say('The rug is wet, but there is not a single footprint on it. Somebody opened a window. That is not a crime.', 'rug'); return 'nobody'; }
      if (w.rug.wet) { say('There are boot prints, but they are still wet. These are minutes old, and Bram has been at the pub since nine.', 'rug', { clear: 'bram' }); return 'nobody'; }
      say('There are boot prints, and they are bone dry. They have been here a while. Size eleven, with a trace of begonia. Hello, Bram.', 'rug', { to: ['bram'], n: 6 });
      if (cream(w, say, 'Bram')) return 'odette';
      say('The award was rinsed by the rain on his way out. And he closed the window after him. His mother raised him well.', 'trophy', { to: ['bram'] });
      return 'bram';
    },
  }),

  job({
    id: 'dryroom', title: 'What storm?', tease: 'Someone has already framed the wrong man.',
    aha: 'Only rain removes the prints, and there is no time to wait for it. Shut the window and open it again, then slam it so the parrot forgets the thunder.',
    victim: 'Barnaby', target: 'victor', actions: 7, fee: 12000,
    brief: ['It is 8:45. Uncle Barnaby Pell has been struck down. Odette did it, and has already framed Bram: open window, wet rug, muddy boots.',
      'Sadly, Bram has been in a police cell since lunch. Hide the storm and blame Victor, who was due at nine and has an alibi until 9:00.'],
    goal: 'Hide every sign of the storm, and blame Victor, after 9:00.',
    win: 'Victor is led away through the door he never came in by. Odette pays {fee}. Outside, it has stopped raining.',
    files: { victor: ['Judging a jam contest up to and including 9:00', 'In tonight’s diary, for nine sharp', 'Always uses the front door'], odette,
      bram: ['In a police cell since lunch', 'It was about a hedge'] },
    items: ['clock', 'window', 'candle', 'rug', 'parrot'],
    start: { window: { open: true }, candle: { lit: false, burnt: 0 }, rug: { wet: 2, prints: true }, parrot: { says: 'Boom!' } },
    without: ['parrot.shout', 'parrot.hall', 'rug.stamp'],
    about: { rug: 'Soaked, with Bram’s boot prints all over it. Fresh rain would wash them off. With the window shut it dries in half an hour, prints and all.',
      parrot: 'It repeats the last loud thing it heard, which was thunder.' },
    furniture: { phone: null, ashtray: null, diary: 'victor', trophy: 'clean' },
    secrets: [
      { id: 'jailbreak', title: 'A jailbreak', hint: 'Odette’s plan was not hopeless. It only needed to look less fresh.', text: 'It turns out Bram escaped hours ago, and had the worst possible luck. Odette was right all along, and is unbearable about it.' },
      { id: 'inside', title: 'An inside job', hint: 'If nobody could have come in, and nobody had, then who is left?', text: 'You hid the storm perfectly, and forgot to leave a murderer. Crumb follows the humming. There is no fee.' },
    ],
    story(w, say, out) {
      if (!out) { burning(say); return 'nobody'; }
      if (out <= 540 && !w.rug.prints && !w.rug.wet && !w.window.open) {
        say(`The candle went out at ${clock(out)}. Victor was still judging jam, and Bram was in my cells.`, 'candle', { clear: 'victor' });
        say('The window is shut and the rug is dry. Nobody came in at all. So it was somebody who was already here.', 'window', { clear: 'bram' });
        say('I can hear humming.', 'parrot', { to: ['odette'], n: 9 });
        return 'secret:inside';
      }
      if (out <= 540) { say(`The candle went out at ${clock(out)}. Victor was still judging jam. He made a child cry at nine exactly. It was not him.`, 'candle', { clear: 'victor' }); return 'nobody'; }
      say(`The candle has burnt down to ${clock(out)}. And the diary says “Victor, 9 sharp.”`, 'candle', { to: ['victor'], n: 6 });
      if (w.rug.prints && !w.rug.wet && !w.window.open) {
        say('But these are Bram’s boot prints, bone dry. He was here for some time. And Bram is in my cells. One moment, I shall ring the station.', 'rug', { to: ['bram'], n: 9 });
        say('Bram is not in my cells. There is a hole in the wall, and it has been neatly planted with begonias.', 'rug');
        return 'secret:jailbreak';
      }
      if (w.rug.prints) { say('But these are Bram’s boot prints, and Bram has been in my cells since lunch. So somebody put them here for me to find.', 'rug'); return 'staged'; }
      if (w.window.open) { say('But the window is wide open. Anybody could have climbed in, and Victor always uses the door.', 'window'); return 'nobody'; }
      if (w.rug.wet) { say('But the rug is wet. That window has been open tonight, so anybody could have climbed in.', 'rug'); return 'nobody'; }
      if (w.parrot.says === 'Boom!') { say('But the parrot says “Boom!” That is thunder, and you do not hear it like that through a closed window. Somebody has had it open.', 'parrot'); return 'nobody'; }
      say('The window is shut and the rug is dry. Nobody climbed in. It was somebody who used the door.', 'window');
      say('And the parrot says “Bang!” That will be the award, meeting Barnaby. Case closed.', 'parrot', { to: ['victor'] });
      return 'victor';
    },
  }),
];
