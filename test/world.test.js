import test from 'node:test';
import assert from 'node:assert/strict';
import { act, begin, items, replay, retell, verbs } from '../js/world.js';
import { storm } from '../js/levels/storm.js';

// Every distinct room reachable in the allowed actions, with one shortest route.
let edge = new Map([[JSON.stringify(begin()), []]]);
const rooms = new Map(edge);
for (let i = 0; i < storm.actions; i++) {
  const next = new Map();
  for (const [key, moves] of edge) {
    const w = JSON.parse(key);
    for (const id of Object.keys(items)) for (const v of verbs(w, id)) {
      const k = JSON.stringify(act(w, `${id}.${v.id}`).world);
      if (!rooms.has(k)) { rooms.set(k, [...moves, `${id}.${v.id}`]); next.set(k, rooms.get(k)); }
    }
  }
  edge = next;
}
const all = [...rooms].map(([k, moves]) => ({ w: JSON.parse(k), moves, r: retell(storm, JSON.parse(k)) }));
const wins = all.filter(a => a.r.won);
const play = (...m) => retell(storm, replay(m).world);

test('winnable, flawlessly, and rarely', () => {
  assert.ok(wins.some(a => a.r.staged === 0));
  assert.ok(wins.length / all.length < 0.03, `${wins.length} of ${all.length}`);
});
test('the storm is always what washes the award', () => assert.ok(wins.every(a => !a.w.trophy.curtain && a.w.rug.wet)));
test('order matters', () => {
  const good = ['trophy.sill', 'clock.wait', 'clock.wait', 'window.open', 'rug.stamp'];
  assert.ok(play(...good).won);
  assert.ok(!play('window.open', 'trophy.sill', 'clock.wait', 'clock.wait', 'rug.stamp').won, 'window first');
  assert.ok(!play('rug.stamp', 'trophy.sill', 'clock.wait', 'clock.wait', 'window.open').won, 'boots first');
});
test('every ending is reachable and every failure explains itself', () => {
  assert.deepEqual([...new Set(all.map(a => a.r.verdict))].sort(), ['bram', 'caught', 'nobody', 'odette', 'staged']);
  assert.ok(all.every(a => a.r.won || a.r.breaker >= 0));
});
