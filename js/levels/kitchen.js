import { suspects } from './pell.js';
import { items } from '../world.js';

// The easy room: no clock, few items, and a cat who does as she pleases.
// Every job has actions to spare. Each turns on what the cat will do next.
const cast = [
  { id: 'cat', name: 'Duchess', full: 'Duchess the cat', role: 'Cat', note: 'Has never been told no. Has often been asked nicely.' },
  ...suspects.filter(s => s.id !== 'victor'),
];
const job = level => ({
  world: true, room: 'kitchen', heading: 'The kitchen', client: 'odette', ruled: 'a kitchen accident',
  how: 'Crumb retells the evening, and stops at the first thing that does not fit.',
  ...level,
  suspects: cast.map(s => ({ ...s, facts: level.files[s.id] })),
  objects: level.items.map(id => ({ id, name: items[id].name, options: [{ id: items[id].look({ ...items[id].start, ...level.start?.[id] }) }, {}] })),
});
const guilty = ['Your client. She did it', 'Her hand print is frozen into the salmon'];
const handprint = (w, say) => {
  if (w.salmon.at === 'stove') say('A frozen salmon, on a cold stove. Somebody gave up on supper.', 'stove');
  say('There is a hand print frozen into this salmon. Slim fingers, three rings. That is Odette’s hand. If only ice did not keep things so well.', 'salmon', { to: ['odette'], n: 9 });
  return 'odette';
};

export const kitchens = [
  job({
    id: 'burglar', title: 'Cat burglar', tease: 'Blame somebody who cannot argue.',
    aha: 'A cat ignores frozen fish. Warm it, and she will destroy the evidence and leave prints, if there is flour to leave them in.',
    victim: 'Hubert', target: 'cat', actions: 5, fee: 2000,
    brief: ['You stage crime scenes for a living. Tonight, Odette Pell has struck down her uncle Hubert with a frozen salmon.',
      'She would like you to blame Duchess, the cat. Set the scene, then call the police, and Inspector Crumb will say what she thinks happened.'],
    goal: 'Make it look as if the cat did it.',
    win: 'Duchess is given nine life sentences, one after the other. Odette pays {fee}, and buys a budgie.',
    files: { cat: ['Asleep in her basket', 'Would do anything for warm fish'], odette: guilty, bram: ['In his greenhouse all night', 'Nothing to do with this'] },
    items: ['flour', 'stove', 'salmon', 'cat'],
    without: ['flour.boots', 'flour.shoes', 'flour.sweep'],
    secrets: [
      { id: 'pie', title: 'Fish pie', text: 'Hubert died as he lived, halfway through a recipe. Nobody is arrested. Odette pays half, and orders in.' },
      { id: 'ghost', title: 'A ghost story', text: 'Crumb writes “ghost” in her notebook and underlines it twice. The house doubles in value. Odette pays you extra.' },
    ],
    story(w, say) {
      if (w.salmon.state === 'frozen') {
        if (w.flour.spilled && w.stove.lit) {
          say('Flour all over the floor. A hot stove. A salmon, ready to go in.', 'flour');
          say('He was making a fish pie, and he slipped. I have seen it happen to better cooks.', 'salmon');
          return 'secret:pie';
        }
        if (w.flour.spilled) say('Flour all over the floor. Was he baking? Not with a cold stove.', 'flour');
        else if (w.stove.lit) say('The stove is hot. Was he cooking? He had not got very far.', 'stove');
        return handprint(w, say);
      }
      say('Fish bones on the stove. So that was the murder weapon, and somebody has eaten it.', 'salmon');
      if (w.flour.tracks.includes('paws')) {
        say('Paw prints in the flour. Right past the body, and straight to the bones.', 'flour', { to: ['cat'], n: 6 });
        say('She killed him for the fish. It is always the fish.', 'cat', { to: ['cat'] });
        return 'cat';
      }
      if (w.flour.spilled) {
        say('Flour all round the body, and not one print in it. So nobody walked away from here.', 'flour');
        say('Nobody living.', 'flour');
        return 'secret:ghost';
      }
      say('The cat looks very pleased with herself. But nothing shows that she went anywhere near the body. If only cats left tracks.', 'cat');
      return 'nobody';
    },
  }),

  job({
    id: 'paw', title: 'Cat’s paw', tease: 'Tonight, the cat is paying.',
    aha: 'The cat adds prints every time she crosses the flour, so let her out before you lay a clean floor.',
    victim: 'Winifred', target: 'odette', client: 'cat', actions: 5, fee: 0,
    brief: ['Cousin Winifred Pell is dead. Duchess the cat pushed a frozen salmon off the top shelf, and watched it land.',
      'She has left paw prints in the flour. She will pay you in mice to blame Odette, and has brought you a pair of Odette’s shoes.'],
    goal: 'Blame Odette. The cat was never here.',
    win: 'Odette is led away in her socks. Duchess pays you in full: eleven mice, one of them still cross.',
    blown: 'Every thread leads back to Duchess. She stares at you until you apologise. There are no mice.',
    files: { cat: ['Your client. She did it', 'Has flour on her paws', 'Goes out whenever the door opens'], odette: ['Asleep upstairs', 'Missing a pair of shoes'], bram: ['In his greenhouse all night', 'Nothing to do with this'] },
    items: ['flour', 'door', 'cat'],
    start: { flour: { spilled: true, tracks: ['paws'] } },
    without: ['flour.boots'],
    about: { cat: w => w.cat.at === 'out' ? 'She is out in the garden, being innocent.' : 'Your client. She has flour on her paws, and she will not be moved. She does go out whenever the door opens.' },
    furniture: { salmon: 'floor-plain' },
    secrets: [
      { id: 'partners', jail: ['cat', 'odette'], title: 'Partners in crime', text: 'Odette and Duchess are arrested together, and share a cell. Only one of them minds. There are no mice.' },
      { id: 'spotless', title: 'Spotless', text: 'You are arrested for the quality of your work. Crumb asks what you use on the tiles.' },
    ],
    story(w, say) {
      const paws = w.flour.tracks.includes('paws'), shoes = w.flour.tracks.includes('shoes');
      if (!w.flour.spilled) {
        if (w.cat.at !== 'out') {
          say('This floor has just been swept. It would be spotless, if it were not for that cat.', 'flour');
          say('There is flour on her paws. So she was here before you swept it.', 'cat', { to: ['cat'], n: 9 });
          return 'cat';
        }
        say('No flour, no prints, and no cat. I have never seen such a clean kitchen.', 'flour');
        say('Only a professional cleans like this at midnight. Would you turn out your pockets, please?', 'door');
        return 'secret:spotless';
      }
      if (paws && shoes) {
        say('Two sets of prints in the flour. Elegant shoes, and small paws, side by side.', 'flour', { to: ['cat', 'odette'], n: 9 });
        say('They were in it together.', 'cat');
        return 'secret:partners';
      }
      if (paws) { say('Paw prints in the flour, right up to the body. And nobody else’s. Well, well. Duchess.', 'flour', { to: ['cat'], n: 9 }); return 'cat'; }
      if (!shoes) { say('Fresh flour, and nobody has set foot in it. Then who spilled it?', 'flour'); return 'nobody'; }
      say('One set of prints in the flour. Narrow heels, very expensive. Those are Odette’s shoes.', 'flour', { to: ['odette'], n: 6 });
      if (w.cat.at !== 'out') { say('But why does the cat have flour on her paws? She was here first. She is not even sorry.', 'cat', { to: ['cat'], n: 9 }); return 'cat'; }
      say('And nobody else was here. Not even a cat.', 'cat', { to: ['odette'] });
      return 'odette';
    },
  }),

  job({
    id: 'boots', title: 'Boots and all', tease: 'Someone has to have come in.',
    aha: 'The cat will spoil the prints or eat the weapon. Open the door first and she does neither.',
    victim: 'Clementine', target: 'bram', actions: 6, fee: 4000,
    brief: ['Aunt Clementine Pell has been struck down with a frozen salmon. Her niece Odette did it, and has left a hand print in the ice.',
      'Make it look as if Bram the gardener walked in from the garden. You have borrowed his boots.'],
    goal: 'Make it look as if Bram walked in from the garden.',
    win: 'Bram is arrested in his socks. Odette pays {fee}, and returns his boots by post.',
    files: { cat: ['Asleep in her basket', 'Would do anything for warm fish', 'Goes out whenever the door opens'], odette: guilty, bram: ['In his greenhouse, alone', 'Very large boots, which you have borrowed'] },
    items: ['flour', 'stove', 'door', 'salmon', 'cat'],
    without: ['flour.shoes', 'flour.sweep'],
    secrets: [
      { id: 'run', title: 'On the run', text: 'Duchess is seen boarding a ferry. Nobody can prove it was not her idea. Odette pays half, and keeps the basket.' },
      { id: 'pantry', jail: ['odette'], title: 'Still in the house', text: 'Crumb opens the pantry. Odette is inside, with a suitcase and most of a trifle. There is no fee.' },
    ],
    story(w, say) {
      if (w.salmon.state === 'frozen') return handprint(w, say);
      const paws = w.flour.tracks.includes('paws'), boots = w.flour.tracks.includes('boots');
      if (w.salmon.state === 'eaten') say('Fish bones on the stove. The murder weapon has been eaten.', 'salmon');
      else say('A warm salmon. If there was ever a hand print on this, it has melted.', 'salmon');
      if (paws && w.door.open) {
        say('Paw prints in the flour, past the body, and out of the door at some speed.', 'flour', { to: ['cat'], n: 6 });
        say(boots ? 'And boot prints, running after her. Good man, Bram. But she had a head start.' : 'The cat has fled the scene. Close the ports.', 'door', { to: ['cat'] });
        return 'secret:run';
      }
      if (paws) { say('Paw prints in the flour, right past the body. I know exactly whose those are.', 'flour', { to: ['cat'], n: 9 }); return 'cat'; }
      if (!boots) {
        if (w.flour.spilled) say('Flour all over the floor, and nobody has walked in it. So I cannot say that anybody came in.', 'flour');
        else say(w.door.open ? 'The garden door is open. But nothing shows that anybody came in.' : 'The door is shut, and the floor is clean. Nothing shows that anybody came in.', 'door');
        return 'nobody';
      }
      say('Boot prints in the flour. Very large, and very muddy. Those are Bram’s.', 'flour', { to: ['bram'], n: 6 });
      if (!w.door.open) {
        say('But the door is shut, and the prints do not go back out. So whoever it was is still in the house.', 'door');
        say('I can hear somebody eating trifle.', 'door', { to: ['odette'], n: 9 });
        return 'secret:pantry';
      }
      say(w.salmon.state === 'eaten' ? 'In from the garden, one murder, a fish supper, and home. The nerve of the man.' : 'In from the garden, one murder, and he put her supper on to warm. How odd. How very like a gardener.', 'door', { to: ['bram'] });
      return 'bram';
    },
  }),
];
