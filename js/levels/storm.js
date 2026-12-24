import { suspects } from './pell.js';
import { items } from '../world.js';

const tonight = {
  victor: ['Judging a jam contest all evening', 'Nothing to do with this, for once'],
  odette: ['Your client. She did it', 'Orange blossom hand cream', 'Plum lipstick'],
  bram: ['In the greenhouse with the vicar until 9:00', 'Nobody has seen him since', 'You have borrowed his boots'],
};

// A job played with world.js instead of engine.js.
export const storm = {
  id: 'storm', world: true, title: 'Any port in a storm', tease: 'The parrot saw everything.',
  victim: 'Septimus', target: 'bram', client: 'odette', actions: 6, stagedLimit: 2, fee: 7000,
  aha: 'One open window does four jobs, if everything is in place before you open it.',
  brief: ['It is 8:45. Great-uncle Septimus Pell has just been struck down with a marmalade award. His niece Odette did it, and the parrot saw.',
    'Make it look as if Bram the gardener climbed in from the garden after 9:00. Before that, he was with the vicar. The cocoa arrives at 9:30.'],
  goal: 'Make it look as if Bram climbed in from the garden after 9:00.',
  how: 'Crumb retells the evening, and stops at the first thing that does not fit.',
  win: 'Bram goes quietly, having already prepared a statement about hedges. Odette pays {fee}. The parrot is asked to consider its position.',
  suspects: suspects.map(s => ({ ...s, facts: tonight[s.id] })),
  objects: Object.entries(items).map(([id, i]) => ({ id, name: i.name, options: [{ id: i.look(i.start) }, {}] })),
  absent: ['phone', 'ashtray', 'hankie'],
};
