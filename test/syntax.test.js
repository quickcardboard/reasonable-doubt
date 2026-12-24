// Some files need a page to run in, so the other tests never load them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const js = new URL('../js/', import.meta.url);
for (const file of readdirSync(js, { recursive: true }).filter(f => f.endsWith('.js'))) {
  test(`${file} parses`, () => {
    const run = spawnSync(process.execPath, ['--input-type=module', '--check', '-'], { input: readFileSync(new URL(file, js)) });
    assert.equal(run.status, 0, String(run.stderr));
  });
}
