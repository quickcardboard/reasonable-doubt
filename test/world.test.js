import test from 'node:test';
import assert from 'node:assert/strict';
import { act, begin, replay, retell, spoil, verbs } from '../js/world.js';
import { kitchens } from '../js/levels/kitchen.js';
import { theatres } from '../js/levels/theatre.js';
import { storms } from '../js/levels/storm.js';
import { ships } from '../js/levels/ship.js';

// Every distinct room reachable in the allowed actions, with a shortest route.
function explore(level) {
  const first = JSON.stringify(begin(level));
  const rooms = new Map([[first, []]]);
  let edge = [first];
  for (let i = 0; i < level.actions; i++) {
    const next = [];
    for (const key of edge) {
      const w = JSON.parse(key);
      for (const id of level.items) for (const v of verbs(level, w, id).filter(v => !(v.cost > 1))) { // longer waits are just repeats
        const k = JSON.stringify(act(level, w, `${id}.${v.id}`).world);
        if (!rooms.has(k)) { rooms.set(k, [...rooms.get(key), `${id}.${v.id}`]); next.push(k); }
      }
    }
    edge = next;
  }
  return [...rooms].map(([k, moves]) => { const w = JSON.parse(k); return { w, moves, r: retell(level, w) }; });
}
const all = Object.fromEntries([...kitchens, ...theatres, ...storms, ...ships].map(l => [l.id, explore(l)]));
const wins = id => all[id].filter(a => a.r.won);
const level = id => [...kitchens, ...theatres, ...storms, ...ships].find(l => l.id === id);
const won = (id, ...m) => retell(level(id), replay(level(id), m).world).won;
if (process.env.SHOW) for (const l of [...kitchens, ...theatres, ...storms, ...ships]) console.log(l.id, wins(l.id).length, '/', all[l.id].length, wins(l.id).map(a => `\n   ${a.r.staged} ${a.moves.join(' ')}`).join(''), l.secrets.map(x => { const h = all[l.id].filter(a => a.r.secret === x.id); return `\n   ${x.id} x${h.length}: ${h[0]?.moves.join(' ')}`; }).join(''));

for (const l of storms) test(`${l.id}: winnable flawlessly but rarely, and needs almost every action`, () => {
  assert.ok(wins(l.id).some(a => a.r.staged === 0));
  assert.ok(wins(l.id).length / all[l.id].length < 0.03, `${wins(l.id).length} of ${all[l.id].length}`);
  assert.ok(wins(l.id).every(a => a.moves.length >= l.actions - 1));
  assert.ok(all[l.id].every(a => a.r.steps.every(s => s.text && !/undefined|null|NaN/.test(s.text))));
  assert.ok(all[l.id].every(a => a.r.won || a.r.secret || a.r.breaker >= 0));
});
test('one long wait equals several short ones', () => {
  for (const l of storms) for (const n of [2, 3])
    assert.deepEqual(replay(l, [n > 2 ? 'clock.wait3' : 'clock.wait2']).world, replay(l, Array(n).fill('clock.wait')).world);
});
test('storm: everything must be in place before the window opens', () => {
  assert.ok(won('storm', 'trophy.sill', 'clock.wait2', 'window.open', 'rug.stamp'));
  assert.ok(!won('storm', 'window.open', 'trophy.sill', 'clock.wait2', 'rug.stamp'));
  assert.ok(!won('storm', 'rug.stamp', 'trophy.sill', 'clock.wait2', 'window.open'));
});
test('witness: the parrot leaves after the wait and before the thunder', () => {
  assert.ok(won('witness', 'trophy.sill', 'clock.wait2', 'parrot.hall', 'window.open', 'parrot.back'));
  assert.ok(!won('witness', 'parrot.hall', 'trophy.sill', 'clock.wait2', 'window.open', 'parrot.back'));
  assert.ok(!won('witness', 'trophy.sill', 'clock.wait2', 'window.open', 'parrot.hall', 'parrot.back'));
});
test('oldnews: the prints must be made wet and left to dry', () => {
  assert.ok(won('oldnews', 'trophy.sill', 'window.open', 'rug.stamp', 'window.close', 'clock.wait2'));
  assert.ok(!won('oldnews', 'trophy.sill', 'window.open', 'rug.stamp', 'clock.wait2', 'window.close'));
});
test('dryroom: reopen to rinse, slam to silence, and only then relight', () => {
  assert.ok(won('dryroom', 'window.close', 'window.open', 'window.slam', 'candle.light', 'clock.wait2', 'candle.snuff'));
  assert.ok(!won('dryroom', 'window.slam', 'candle.light', 'clock.wait2', 'candle.snuff'));
  assert.ok(!won('dryroom', 'window.close', 'window.open', 'window.close', 'candle.light', 'clock.wait2', 'candle.snuff'));
});
test('three jobs can be won in two different ways', () => {
  assert.ok(won('storm', 'trophy.curtain', 'clock.wait2', 'window.open', 'rug.stamp'));
  assert.ok(won('witness', 'trophy.curtain', 'clock.wait2', 'parrot.hall', 'window.open', 'parrot.back'));
  assert.ok(won('oldnews', 'trophy.curtain', 'window.open', 'rug.stamp', 'window.close', 'clock.wait2'));
});
for (const l of [...kitchens, ...theatres, ...storms, ...ships]) test(`${l.id}: every secret can be found, and none by doing nothing`, () => {
  assert.ok(l.actions >= 5 && l.actions <= 7);
  const got = new Set(all[l.id].map(a => a.r.secret).filter(Boolean));
  assert.deepEqual([...got].sort(), l.secrets.map(s => s.id).sort());
  assert.ok(!retell(l, begin(l)).secret);
});
for (const l of [...kitchens, ...theatres]) test(`${l.id}: gentle, but never won by accident`, () => {
  const shortest = Math.min(...wins(l.id).map(a => a.moves.length));
  assert.ok(shortest >= 3 && shortest < l.actions, `shortest ${shortest}`);
  assert.ok(all[l.id].every(a => a.r.won || a.r.secret || a.r.breaker >= 0));
  assert.ok(all[l.id].every(a => a.r.steps.length && a.r.steps.every(s => s.text && !/undefined|null|NaN/.test(s.text))));
});
test('the cat: flour before fish, and out before flour', () => {
  assert.ok(won('burglar', 'flour.spill', 'salmon.stove', 'stove.light'));
  assert.ok(!won('burglar', 'salmon.stove', 'stove.light', 'flour.spill'));
  assert.ok(won('paw', 'door.open', 'flour.sweep', 'flour.spill', 'flour.shoes'));
  assert.ok(!won('paw', 'flour.sweep', 'flour.spill', 'flour.shoes', 'door.open'));
  assert.ok(won('boots', 'door.open', 'flour.spill', 'flour.boots', 'stove.light', 'salmon.stove'));
  assert.ok(won('boots', 'salmon.stove', 'stove.light', 'door.open', 'flour.spill', 'flour.boots')); // she eats it first
  assert.ok(!won('boots', 'flour.spill', 'flour.boots', 'door.open', 'salmon.stove', 'stove.light'));
});
for (const l of ships) test(`${l.id}: rarely won, and only with almost every action`, () => {
  assert.ok(wins(l.id).length && wins(l.id).length / all[l.id].length < 0.07, `${wins(l.id).length} of ${all[l.id].length}`);
  assert.ok(wins(l.id).every(a => a.moves.length >= l.actions - 1));
  assert.ok(all[l.id].every(a => a.r.steps.length && a.r.steps.every(s => s.text && !/undefined|null|NaN/.test(s.text))));
  assert.ok(all[l.id].every(a => a.r.won || a.r.secret || a.r.breaker >= 0));
});
test('the ship: the order of leans matters', () => {
  assert.ok(won('overboard', 'tube.right', 'porthole.open', 'tube.left', 'porthole.close', 'cabin.open', 'tube.right'));
  assert.ok(!won('overboard', 'porthole.open', 'tube.left', 'tube.right', 'porthole.close', 'cabin.open', 'tube.right'));
  assert.ok(won('courier', 'porthole.open', 'tube.left', 'porthole.close', 'tube.left', 'tube.right'));
  assert.ok(won('courier', 'cabin.close', 'porthole.open', 'tube.left', 'tube.right', 'cabin.open', 'tube.right'));
  assert.ok(!won('courier', 'porthole.open', 'tube.left', 'tube.right')); // he leaves without it
  assert.ok(won('locked', 'porthole.open', 'tube.left', 'cabin.open', 'tube.right', 'tube.left', 'cabin.close', 'tube.right'));
});
test('before the job is done, a secret ending gives nothing away', () => {
  for (const l of [...kitchens, ...theatres, ...storms, ...ships]) for (const { r } of all[l.id].filter(a => a.r.secret)) {
    const s = spoil(r);
    assert.ok(r.steps.length > 1, `${l.id} ${r.secret} has nothing to stop short of`);
    assert.ok(s.verdict === 'nobody' && !s.secret && !s.won && s.steps.length === r.steps.length);
    assert.ok(!s.steps.some(x => x.text === r.steps.at(-1).text));
  }
});
