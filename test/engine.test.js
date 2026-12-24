import test from 'node:test';
import assert from 'node:assert/strict';
import level from '../js/levels/marmalade.js';
import { budget, initial, investigate, RULES } from '../js/engine.js';

const play = changes => investigate(level, { ...initial(level), ...changes });

// Every scene a player can actually afford.
function* scenes(i = 0, scene = initial(level)) {
  if (i === level.objects.length) { yield scene; return; }
  for (const o of level.objects[i].options) {
    const s = { ...scene, [level.objects[i].id]: o.id };
    const b = budget(level, s);
    if (b.actions >= 0 && b.bag >= 0) yield* scenes(i + 1, s);
  }
}
const all = [...scenes()].map(scene => ({ scene, r: investigate(level, scene) }));

test('doing nothing gets the client arrested', () =>
  assert.equal(play({}).verdict, 'odette'));

test('a careful scene convicts Victor with no suspicion', () => {
  const s = { clock: 't915', glasses: 'two', trophy: 'wiped', ashtray: 'cigar', phone: 'left', ledger: 'desk' };
  assert.ok(budget(level, { ...initial(level), ...s }).actions >= 0);
  assert.ok(play(s).won);
});

test('forgetting the clock clears Victor, and the breaker says so', () => {
  const r = play({ glasses: 'clean', trophy: 'wiped', ashtray: 'cigar', phone: 'left' });
  assert.ok(!r.won);
  assert.equal(r.steps[r.breaker].clear, 'victor');
});

test('dying after the body was found is staged', () =>
  assert.equal(play({ clock: 't945' }).verdict, 'staged'));

test('restarting the clock does not excuse leaving the client’s traces', () => {
  const lazy = all.filter(a => a.r.won && a.scene.clock === 'ticking' &&
    a.scene.trophy === 'cream' && a.scene.glasses === 'lipstick');
  assert.equal(lazy.length, 0);
});

test('every ending is reachable within budget', () => {
  const seen = new Set(all.map(a => a.r.verdict));
  assert.deepEqual([...seen].sort(), ['bram', 'nobody', 'odette', 'staged', 'victor']);
});

test('every rule can fire, and every failure explains itself', () => {
  const fired = new Set(all.flatMap(a => a.r.steps.map(s => s.rule)));
  assert.deepEqual(RULES.map(r => r[0]).filter(r => !fired.has(r)), []);
  for (const { r } of all) {
    assert.ok(r.steps.every(s => s.text));
    if (!r.won && r.verdict !== 'nobody') assert.ok(r.breaker >= 0);
  }
});

test('the job is winnable but not by accident', () => {
  const share = all.filter(a => a.r.won).length / all.length;
  assert.ok(share > 0.005 && share < 0.1, `win share ${share}`);
});
