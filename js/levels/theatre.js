import { suspects } from './pell.js';
import { begin, items, looks } from '../world.js';

// Things fall. One rope holds up the chandelier, and its other end has a hook
// for flying the leading lady on her painted cloud. The chandelier is heavier.
const job = level => {
  const l = {
    world: true, room: 'theatre', heading: 'The theatre', client: 'odette', ruled: 'an artistic difference',
    ...level,
    suspects: suspects.map(s => ({ ...s, facts: level.files[s.id] })),
  };
  const first = looks(begin(l));
  return { ...l, objects: l.items.map(id => ({ id, name: items[id].name, options: [{ id: first[id] }, {}] })) };
};
const files = {
  victor: ['Owns the theatre', 'Was told that the rope is old', 'Said that old was charming'],
  odette: ['Your client. She did it', 'The understudy', 'Has lost her fan'],
  bram: ['Works the ropes and the spotlight', 'Ties every knot himself'],
};
const fan = (say, more = '') => {
  say(`${more}There is a fan by the trapdoor, with “O.P.” on it in gold. Odette Pell, the understudy. She goes on tomorrow, I believe.`, 'fan', { to: ['odette'], n: 9 });
  return 'odette';
};
const aimed = say => {
  say('But the spotlight is pointing straight at the rope. Somebody aimed it. And Bram works the spotlight.', 'spotlight', { to: ['bram'], n: 9 });
  return 'bram';
};
const old = say => say('The rope is scorched right through. Victor was told it was too old, and too near the light. He said it had character.', 'rope', { to: ['victor'], n: 9 });

export const theatres = [
  job({
    id: 'leg', title: 'Break a leg', tease: 'It was going to fall sooner or later.',
    aha: 'The chandelier can fall twice: once onto the stage to flatten the fan, and again through the trapdoor.',
    victim: 'Florence', target: 'victor', actions: 6, fee: 6000,
    brief: ['Dame Florence Pell, the leading lady, has been sent through the trapdoor by Odette, her understudy, cloud and all.',
      'Make it look as if the chandelier fell on her. Victor owns the theatre, and has never replaced that rope. Odette has dropped her fan up there.'],
    goal: 'Make it look as if the chandelier fell on her, because Victor’s old rope gave way.',
    win: 'Victor is arrested between the acts. Odette pays {fee}, and gets three curtain calls.',
    files,
    items: ['spotlight', 'trap', 'rope', 'body', 'chandelier', 'fan'],
    without: ['rope.hook', 'rope.unhook', 'rope.loose'],
    start: { trap: { open: true }, body: { who: 'Florence', at: 'below' } },
    secrets: [
      { id: 'nobody', title: 'What body?', text: 'Crumb hands Odette her fan, wishes everybody good night, and goes home. Florence is found in the spring. Odette pays half.' },
      { id: 'magic', title: 'A magic trick', text: 'Crumb buys a ticket for tomorrow. The trick is never performed again, for want of a chandelier. Odette pays half.' },
    ],
    story(w, say) {
      const c = w.chandelier.at;
      if (!w.trap.open) {
        if (c === 'up') { say('I was told there was a body. I see an empty stage, and a fan.', 'trap'); say('This is yours, I think, Miss Pell. Good night.', 'fan'); return 'secret:nobody'; }
        if (c === 'stage') {
          say('An empty stage. No leading lady. Only a chandelier, where she was standing.', 'chandelier');
          say('She vanished, and a chandelier appeared. Bravo! How was it done?', 'trap');
          return 'secret:magic';
        }
        say('She is under the stage, and so is the chandelier. But the trapdoor is shut above them. Somebody has been tidying up.', 'trap');
        return 'nobody';
      }
      if (c === 'up') return fan(say, 'She fell through the trapdoor. Or she was pushed. ');
      say('The chandelier came down, went through the trapdoor, and landed on her. What a way to leave the stage.', 'chandelier');
      if (!w.fan.flat) return fan(say, 'But she was not alone. ');
      if (w.spotlight.aim === 'rope') return aimed(say);
      old(say);
      return 'victor';
    },
  }),

  job({
    id: 'angel', title: 'Fallen angel', tease: 'She always wanted to fly.',
    aha: 'The chandelier is the counterweight. Hook her on, and dropping it sends her up.',
    victim: 'Octavia', target: 'bram', actions: 6, fee: 7000,
    brief: ['Octavia Pell was to fly tonight, as an angel on a painted cloud. Odette, her understudy, struck her down before she left the ground.',
      'Make it look as if her cloud fell out of the sky. Bram is in charge of the hook and the knot. The chandelier has no part in this opera.'],
    goal: 'Make it look as if her cloud fell onto the stage, with no chandelier beside it.',
    win: 'Bram says he has never dropped a soprano before. Odette pays {fee}, and asks for a net.',
    files,
    items: ['rope', 'trap', 'body', 'chandelier', 'fan'],
    start: { body: { who: 'Octavia' } },
    secrets: [
      { id: 'miracle', title: 'A miracle', text: 'Crumb removes her hat. Octavia is declared a saint, and the theatre a place of pilgrimage. Odette sells the candles.' },
      { id: 'critic', title: 'Everyone’s a critic', text: 'The chandelier had sat through every one of her performances. The jury understands. Odette pays half.' },
    ],
    story(w, say) {
      const c = w.chandelier.at, b = w.body;
      if (b.at === 'up') {
        say('She is up there, on a cloud. She looks very peaceful.', 'body');
        say('I have been a detective for thirty years, and I have never seen an angel before.', 'body');
        return 'secret:miracle';
      }
      if (!w.fan.flat) return fan(say, b.at === 'below' ? 'She is under the stage. Nobody flies downwards. ' : 'She never left the ground. ');
      if (b.at === 'below') { say('She is under the stage. If her cloud had fallen, it would have stopped here, on the boards.', 'body'); return 'nobody'; }
      if (!b.fell) {
        say('A chandelier has fallen on her. Her cloud never left the ground, and nobody was near her.', 'chandelier');
        say('It waited for her high note. Then it could bear no more.', 'chandelier');
        return 'secret:critic';
      }
      say('Her cloud fell from a great height. She was flying, and then she was not.', 'body');
      if (c === 'stage') { say('But there is a chandelier next to her. There is no chandelier in this opera. If it were put away under the stage, I would not have to ask.', 'chandelier'); return 'nobody'; }
      say('The hook is empty, and the knot has come undone. And who looks after the hook and the knot? Bram.', 'rope', { to: ['bram'], n: 9 });
      return 'bram';
    },
  }),

  job({
    id: 'raise', title: 'Raise the dead', tease: 'First, get her out of the cellar.',
    aha: 'The hook reaches through an open trapdoor. She goes up as the chandelier goes down, and then the floor has to be there to catch her.',
    victim: 'Rosalind', target: 'victor', actions: 7, fee: 12000,
    brief: ['Rosalind Pell has been sent through the trapdoor by Odette, her understudy. She was to fly tonight, as a swan on a cloud.',
      'Make it look as if her cloud fell onto the stage, because Victor’s old rope gave way. Bram works the spotlight, so leave it as you found it.'],
    goal: 'Make it look as if her cloud fell onto the stage, because Victor’s old rope gave way.',
    win: 'Victor is arrested, and blames the swan. Odette pays {fee}, and is magnificent on Tuesday.',
    files,
    items: ['spotlight', 'rope', 'trap', 'body', 'chandelier', 'fan'],
    start: { trap: { open: true }, body: { who: 'Rosalind', at: 'below' } },
    secrets: [
      { id: 'phantom', title: 'The phantom', text: 'Crumb screams. The orchestra starts up by itself. Tickets sell out until March, and Odette pays you double.' },
      { id: 'odds', title: 'Unluckiest day', text: 'Crumb works out the odds on the back of a programme, and runs out of programme. Nobody is arrested. Odette pays half.' },
    ],
    story(w, say) {
      const c = w.chandelier.at, b = w.body;
      if (b.at === 'up') {
        say('She came up through the trapdoor, and now she is floating above the stage. In the dark. On a cloud.', 'body');
        say('I know this opera. I did not think it was a true story.', 'body');
        return 'secret:phantom';
      }
      if (b.at === 'below') {
        if (!w.trap.open) { say('I was told there was a body. There is nobody on this stage. Call me again when you have found her.', 'trap'); return 'nobody'; }
        if (b.fell && c === 'below') {
          say('Her cloud fell out of the sky. Straight through an open trapdoor.', 'trap');
          say('And onto a chandelier. Nobody could plan an evening like this.', 'chandelier');
          return 'secret:odds';
        }
        return fan(say, c === 'below' ? 'She is under the stage, under a chandelier. If she was flying, she was going the wrong way. ' : 'She is under the stage. Swans do not fly down there. ');
      }
      if (!w.fan.flat) return fan(say);
      say('Her cloud fell from a great height, and landed on the stage. The swan has sung.', 'body');
      if (w.rope.state !== 'burnt') { say('The rope is sound, but the hook is empty. So somebody let the cloud go. And who looks after the hook? Bram.', 'rope', { to: ['bram'], n: 9 }); return 'bram'; }
      if (w.spotlight.aim === 'rope') return aimed(say);
      old(say);
      return 'victor';
    },
  }),
];
