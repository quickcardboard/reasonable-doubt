import test from 'node:test';
import assert from 'node:assert/strict';
import levels from '../js/levels/index.js';
import { budget, initial, investigate, RULES } from '../js/engine.js';

// Every scene a player can actually afford.
function* scenes(level, i = 0, scene = initial(level)) {
  if (i === level.objects.length) { yield scene; return; }
  for (const o of level.objects[i].options) {
    const s = { ...scene, [level.objects[i].id]: o.id };
    const b = budget(level, s);
    if (b.actions >= 0 && b.bag >= 0) yield* scenes(level, i + 1, s);
  }
}
const all = Object.fromEntries(levels.map(l =>
  [l.id, [...scenes(l)].map(scene => ({ scene, r: investigate(l, scene) }))]));
const wins = id => all[id].filter(a => a.r.won);
const always = (id, obj, opt) => assert.ok(wins(id).every(a => a.scene[obj] === opt),
  `${id} can be won without ${obj}=${opt}`);

for (const level of levels) {
  test(`${level.id}: winnable, but not by doing nothing or by accident`, () => {
    assert.ok(!investigate(level, initial(level)).won);
    const share = wins(level.id).length / all[level.id].length;
    assert.ok(share > 0 && share < 0.07, `win share ${share}`);
  });
  test(`${level.id}: every failure explains itself`, () => {
    for (const { r } of all[level.id]) {
      assert.ok(r.steps.every(s => s.text && !/[{}]|undefined/.test(s.text)));
      if (!r.won && r.verdict !== 'nobody') assert.ok(r.breaker >= 0);
    }
  });
}

// The aha of each job must be the only way through it.
test('ambrose cannot be won by burying both of Odette\u2019s traces', () =>
  assert.ok(!wins('ambrose').some(a => a.scene.trophy === 'cream' && a.scene.glasses === 'lipstick')));
test('cordelia needs nine exactly', () => always('cordelia', 'clock', 't900'));
test('rupert needs the client\u2019s hand cream back on the weapon', () => always('rupert', 'trophy', 'cream'));
test('barnaby is only ever won by framing the framer', () =>
  assert.ok(wins('barnaby').every(a => a.r.framed)));

test('every rule is used somewhere', () => {
  const heard = new Set(levels.flatMap(l => all[l.id].flatMap(a => a.r.steps.map(s => s.rule))));
  assert.deepEqual(RULES.map(r => r[0]).filter(r => !heard.has(r)), []);
});
