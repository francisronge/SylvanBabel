import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { makeBatchPlan, readSentenceFile, runBatch, BATCH_FRAMEWORK } from '../scripts/runBabelBatch.mjs';

test('the batch workbench reads newline and JSON sentence sets as Minimalism runs', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'babel-batch-input-'));
  try {
    const lines = path.join(root, 'sentences.txt');
    const json = path.join(root, 'sentences.json');
    fs.writeFileSync(lines, '# comment\n\nMia laughed.\nThe farmer ate the pig.\n');
    fs.writeFileSync(json, JSON.stringify([{ sentence: '李四来了。' }, 'Mia smiled.']));
    assert.deepEqual(readSentenceFile(lines), ['Mia laughed.', 'The farmer ate the pig.']);
    assert.deepEqual(readSentenceFile(json), ['李四来了。', 'Mia smiled.']);
    const plan = makeBatchPlan({ sentences: readSentenceFile(lines), provider: 'anthropic',
      model: 'anthropic:claude-opus-5-6', effort: 'medium', out: path.join(root, 'out') });
    assert.equal(BATCH_FRAMEWORK, 'minimalism');
    assert.deepEqual(plan.map(item => item.framework), ['minimalism', 'minimalism']);
    assert.match(plan[0].directory, /001-mia-laughed$/u);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('the batch workbench rejects unsupported providers and empty sentence sets', () => {
  assert.throws(() => makeBatchPlan({ sentences: [], provider: 'anthropic', model: 'm', effort: 'medium', out: '/tmp/out' }), /at least one sentence/iu);
  assert.throws(() => makeBatchPlan({ sentences: ['Mia laughed.'], provider: 'openai', model: 'm', effort: 'medium', out: '/tmp/out' }), /codex or anthropic/iu);
});

test('a runner rejection is recorded even when it fails before making its run directory', async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'babel-batch-runner-failure-'));
  const previousExitCode = process.exitCode;
  t.after(() => {
    process.exitCode = previousExitCode;
    fs.rmSync(root, { recursive: true, force: true });
  });
  const out = path.join(root, 'batch');
  const manifest = await runBatch({
    sentences: ['Mia laughed.'], provider: 'codex', model: 'openai:not-a-real-model', effort: 'high', out, execute: true
  });
  assert.equal(manifest.success, false);
  assert.equal(manifest.runs.length, 1);
  assert.equal(manifest.runs[0].status, 'failed');
  assert.match(manifest.runs[0].log, /^runner-logs\/001-codex\.log$/u);
  assert.ok(fs.existsSync(path.join(out, manifest.runs[0].log)));
  assert.equal(fs.existsSync(path.join(out, '001-mia-laughed')), false);
  assert.equal(JSON.parse(fs.readFileSync(path.join(out, 'batch.json'), 'utf8')).runs.length, 1);
});
