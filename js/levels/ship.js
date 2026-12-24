import { suspects } from './pell.js';
import { begin, items, looks } from '../world.js';

// Everything slides. You hardly touch the evidence: you lean the whole ship, and
// decide beforehand what is open, what is shut, and what is in the way.
const job = level => {
  const l = {
    world: true, room: 'ship', heading: 'The cabin', client: 'odette', ruled: 'seasick',
    ...level,
    suspects: suspects.map(s => ({ ...s, facts: level.files[s.id] })),
  };
  const first = looks(begin(l));
  return { ...l, objects: l.items.map(id => ({ id, name: items[id].name, options: [{ id: first[id] }, {}] })) };
};
const odette = ['Your client. She did it', 'Orange blossom hand cream', 'Never travels without her pearls'];
const cream = (say, name) => {
  say(`The murder weapon is this telescope, and it is covered in orange blossom hand cream. ${name} does not moisturise. Odette does.`, 'telescope', { to: ['odette'], n: 9 });
  return 'odette';
};
// Where Crumb looks for something that may have left the room.
const spot = (w, id) => ({ hall: 'cabin', home: 'cabin', sea: 'porthole' })[w[id].at] || id;
const pearls = (w, say) => {
  say(({ hall: 'There are pearls in the corridor.', home: 'There are pearls in the penguin’s bed.' }[w.pearls.at] || 'There are pearls in here.') + ' Odette Pell never travels without hers. And here they are, without her.', spot(w, 'pearls'), { to: ['odette'], n: 9 });
  return 'odette';
};

export const ships = [
  job({
    id: 'overboard', title: 'Next door', tease: 'One thing must leave by the porthole, and one by the door.',
    aha: 'The case holds the pearls back for one lean. That is your chance to get the telescope off the shelf without them.',
    victim: 'Algernon', target: 'victor', actions: 6, fee: 9000,
    brief: ['Algernon Pell, marmalade heir, has been struck down in his bunk with a brass telescope. His niece Odette did it, and left her pearls behind.',
      'Make it look as if Victor did it and ran. He has the cabin next door, so the telescope should be out in the corridor.'],
    goal: 'Make it look as if Victor ran off next door and dropped the telescope in the corridor.',
    win: 'Victor is locked in his own cabin, which he says is smaller. Odette pays {fee}, and asks you for new pearls.',
    files: { victor: ['Has the cabin next door', 'Was heard running tonight', 'Says that it was for the buffet'], odette, bram: ['Looks after the potted palms', 'Up on deck all evening, with the palms'] },
    items: ['tube', 'porthole', 'cabin', 'telescope', 'pearls'],
    start: { pearls: { cased: true } },
    secrets: [
      { id: 'sleep', title: 'Died in his sleep', text: 'There is not a mark on the room. Crumb tucks Algernon in, and tiptoes out. Odette pays half, because it was so restful.' },
      { id: 'partners', jail: ['victor', 'odette'], title: 'Partners in crime', text: 'Victor and Odette are arrested together. They have never even liked each other. The wedding is in June. There is no fee.' },
    ],
    story(w, say) {
      const t = w.telescope, p = w.pearls.at;
      if (t.at === 'sea' && p === 'sea') {
        say('There is no weapon. There is no clue of any kind. There is only a man in his bunk, looking very comfortable.', spot(w, 'telescope'));
        say('He was eighty-four. It was past his bedtime. Shh.', 'tube');
        return 'secret:sleep';
      }
      if (t.at === 'hall' && p === 'hall') {
        say('A telescope and a string of pearls, side by side in the corridor.', 'cabin');
        say('Outside Victor’s door, and they are Odette’s pearls. They did it together, and ran off hand in hand. How romantic.', 'cabin', { to: ['victor', 'odette'], n: 9 });
        return 'secret:partners';
      }
      if (p !== 'sea') return pearls(w, say);
      if (t.cream) return cream(say, 'Victor');
      if (t.at !== 'hall') { say('The murder weapon is this telescope. It is quite clean, and it is still in here. So nobody ran anywhere with it.', 'telescope'); return 'nobody'; }
      say('The murder weapon is out in the corridor. Somebody ran off with it, and dropped it.', 'cabin');
      if (w.porthole.open) { say('But the porthole is wide open. Who carries a telescope down a corridor, when he could drop it in the sea? Somebody wanted me to find it.', 'porthole'); return 'nobody'; }
      say('It is right outside Victor’s door. And Victor was heard running tonight.', 'cabin', { to: ['victor'], n: 9 });
      return 'victor';
    },
  }),

  job({
    id: 'courier', title: 'Special delivery', tease: 'He is small, and he is very reliable.',
    aha: 'He has to be soaked before he will let go, and he needs one calm lean to pick it up again before he leaves.',
    victim: 'Beatrix', target: 'bram', actions: 6, fee: 11000,
    brief: ['Beatrix Pell has been struck down in her bunk with a brass telescope. Her niece Odette did it. The ship’s penguin has picked up the telescope, and will not give it back.',
      'He sleeps in Bram’s cabin. Make sure that a nice clean telescope is found there, and that Odette’s pearls are not found at all.'],
    goal: 'Have the telescope found in Bram’s cabin, without a trace of Odette on it or in here.',
    win: 'Bram is arrested in his pyjamas. The penguin gives evidence, and then a small bow. Odette pays {fee}.',
    files: { victor: ['At the captain’s table all evening', 'Told the captain how to sail'], odette, bram: ['Shares his cabin with the penguin', 'Alone in bed all evening', 'Beatrix once called his palms “limp”'] },
    items: ['tube', 'porthole', 'cabin', 'penguin', 'telescope', 'pearls'],
    start: { cabin: { open: true }, telescope: { at: 'penguin' } },
    secrets: [
      { id: 'proposal', title: 'A proposal', text: 'When a penguin brings you something round and shiny, it is a proposal. Crumb says yes. The case is forgotten, and Odette wants her pearls back.' },
      { id: 'case', title: 'A black and white case', text: 'The penguin is led away in very small handcuffs. He was dressed for court already. Odette pays half.' },
    ],
    story(w, say) {
      const t = w.telescope, home = w.penguin.at === 'home';
      if (w.pearls.at === 'penguin') {
        say('Hello, little man. What have you got there? Pearls? For me?', 'penguin');
        say('Nobody has ever… Excuse me. I have something in my eye.', 'penguin');
        return 'secret:proposal';
      }
      if (w.pearls.at !== 'sea') return pearls(w, say);
      if (t.at === 'home') {
        say('There is no weapon in here. But I have looked in the other cabins, and there is a telescope in Bram’s bed.', 'cabin');
        if (t.cream) { say('It is covered in orange blossom hand cream. Bram does not moisturise. Odette does.', 'cabin', { to: ['odette'], n: 9 }); return 'odette'; }
        say('It has been washed. Now why would a gardener wash a telescope, and take it to bed? Hello, Bram.', 'cabin', { to: ['bram'], n: 9 });
        return 'bram';
      }
      if (t.cream) return cream(say, 'Bram');
      if (t.at === 'penguin') {
        say('Nobody move. The suspect is still in the room, and he is holding the murder weapon.', 'penguin');
        say('Small. Well dressed. No alibi. And look at those eyes. He would do it again.', 'penguin');
        return 'secret:case';
      }
      say(`The murder weapon is ${t.at === 'hall' ? 'out in the corridor' : 'on the floor'}, washed clean. ${home ? 'Nobody took it home with them.' : 'Anybody could have dropped it.'}`, spot(w, 'telescope'));
      return 'nobody';
    },
  }),

  job({
    id: 'locked', title: 'The locked cabin', tease: 'Nobody came in by the door.',
    aha: 'The trunk locks the door for you. But the penguin has to leave first, and the trunk has to back out of the doorway before the door will shut.',
    victim: 'Cornelia', target: 'victor', actions: 7, fee: 15000,
    brief: ['Cornelia Pell has been struck down in her bunk with a brass telescope. Her niece Odette did it, and left by the door.',
      'Make it look as if Victor climbed in through the porthole, robbed Cornelia, and climbed out again. So the door must be shut, with the trunk against it. The penguin is not Cornelia’s. Somebody let him in by the door.'],
    goal: 'Make it look as if Victor came and went by the porthole, and took the pearls and the telescope.',
    win: 'Victor is arrested halfway up a rope ladder. He says it is for exercise. Odette pays {fee}, and tips the captain.',
    files: { victor: ['Has the cabin directly above', 'Owns a rope ladder', 'Uses it to leave hotels'], odette: [...odette.slice(0, 2), 'Has a key to this cabin'], bram: ['Shares his cabin with the penguin', 'Afraid of heights, and of ladders'] },
    items: ['tube', 'porthole', 'cabin', 'trunk', 'penguin', 'telescope', 'pearls'],
    about: { pearls: 'Cornelia’s pearls. A thief would have taken them. They slide wherever the ship leans.' },
    secrets: [
      { id: 'mystery', title: 'The perfect mystery', text: 'Crumb has waited thirty years for a real locked room. She does not want it solved. The book sells very well, and Odette pays half.' },
      { id: 'abandon', title: 'Abandon ship!', text: 'Crumb takes the first lifeboat. The ship is perfectly all right. Odette has it all to herself, and pays you from the captain’s safe.' },
    ],
    story(w, say) {
      const t = w.telescope, door = w.cabin.open, blocked = w.trunk.at === 'right', home = w.penguin.at === 'home';
      if (t.at !== 'sea') {
        if (t.cream) {
          if (t.at !== 'home') return cream(say, 'Victor');
          say('There is a telescope in the penguin’s bed, covered in orange blossom hand cream. Odette’s, I believe.', 'cabin', { to: ['odette'], n: 9 });
          return 'odette';
        }
        say('The murder weapon never went out of the porthole. So neither did the murderer.', spot(w, 'telescope'));
        return 'nobody';
      }
      if (w.pearls.at !== 'sea') { say('Cornelia’s pearls have not gone far. What sort of thief leaves without the pearls?', spot(w, 'pearls')); return 'nobody'; }
      if (door && home && !blocked && w.porthole.open) {
        say('The pearls have gone. The telescope has gone. The door and the porthole are wide open, and even the penguin has left.', 'cabin');
        say('A penguin always knows. We are sinking!', 'porthole');
        return 'secret:abandon';
      }
      say('The pearls are missing, and so is whatever struck her. A robbery.', 'porthole');
      if (door) { say('But the door is open. Anybody could have walked in.', 'cabin'); return 'nobody'; }
      if (!blocked) { say('But there is nothing against the door. Anybody with a key could have come in.', 'cabin'); return 'nobody'; }
      if (!w.porthole.open) {
        say('The trunk is against the door. The porthole is shut. Nobody could have come in, and nobody could have left.', 'trunk');
        say('It is impossible. It is completely impossible. Oh, this is the happiest night of my life.', 'porthole');
        return 'secret:mystery';
      }
      say('The trunk is against the door, so nobody came in that way.', 'trunk');
      if (!home) { say('But this penguin lives with Bram. So somebody did open the door tonight, and let him in.', 'penguin'); return 'nobody'; }
      say('But the porthole is open. And who sleeps directly above it, with a rope ladder? Victor.', 'porthole', { to: ['victor'], n: 9 });
      return 'victor';
    },
  }),
];
