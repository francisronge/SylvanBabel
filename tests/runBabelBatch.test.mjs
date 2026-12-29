import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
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
  assert.throws(() => makeBatchPlan({ sentences: ['Mia laughed.'], provider: 'unknown', model: 'm', effort: 'medium', out: '/tmp/out' }), /Provider must be/iu);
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

const batchCli = (t, provider, args, env = {}) => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'babel-api-batch-'));
  t.after(() => fs.rmSync(out, { recursive: true, force: true }));
  const stub = new URL('./helpers/batchProviderStub.mjs', import.meta.url);
  const result = spawnSync(process.execPath, ['scripts/runBabelBatch.mjs', '--sentence', 'Mia laughed.',
    '--provider', provider, '--out', out, ...args], {
    cwd: path.resolve(import.meta.dirname, '..'), encoding: 'utf8',
    env: { ...process.env, NODE_ENV: 'production', NODE_OPTIONS: `--import=${stub.href}`,
      OPENAI_BACKGROUND_POLL_INTERVAL_MS: '1000', CODEX_HOME: out,
      ANTHROPIC_API_KEY: '', OPENAI_API_KEY: '', GEMINI_API_KEY: '', ...env }
  });
  const manifest = JSON.parse(fs.readFileSync(path.join(out, 'batch.json')));
  const [run] = manifest.runs;
  const directory = path.join(out, run.directory);
  const read = name => fs.readFileSync(path.join(directory, name), 'utf8');
  const log = fs.readFileSync(path.join(run.log === 'runner.log' ? directory : out, run.log), 'utf8');
  assert.equal(result.status, manifest.success ? 0 : 1, result.stderr);
  return { manifest, run, read, log, directory, out };
};

const assertKeyAbsent = (out, key) => {
  for (const file of fs.readdirSync(out, { recursive: true, withFileTypes: true })) {
    if (file.isFile()) assert.ok(!fs.readFileSync(path.join(file.parentPath, file.name)).includes(key), file.name);
  }
};

const apiProviders = [
  ['anthropic', 'ANTHROPIC_API_KEY', 'https://api.anthropic.com/v1/messages', 'claude-opus-5-6'],
  ['openai', 'OPENAI_API_KEY', 'https://api.openai.com/v1/responses', 'gpt-6.1-sol'],
  ['google', 'GEMINI_API_KEY', 'https://generativelanguage.googleapis.com/v1beta/interactions', 'gemini-4-neon']
];

for (const [provider, variable, endpoint, model] of apiProviders) {
  test(`${provider} batch uses the chosen API key and archives the exact request and Replay`, t => {
    const key = 'dummy-batch-test-secret';
    const { run, read, log, out } = batchCli(t, provider, ['--run', '--effort', 'low'], {
      [variable]: key, EXPECTED_BATCH_AUTH: provider === 'openai' ? 'Bearer ' + key : key
    });
    assert.equal(run.status, 'completed', log);
    const calls = read('mock.ndjson').trim().split('\n').map(line => JSON.parse(line));
    assert.deepEqual(calls.map(call => [call.method, call.url]), provider === 'anthropic'
      ? [['POST', endpoint]] : [['POST', endpoint], ['GET', endpoint + '/job1']]);
    assert.ok(calls.every(call => call.correctKey));
    assert.equal(calls[0].body, read('request.json'));
    const body = JSON.parse(calls[0].body);
    assert.equal(body.model, model);
    assert.equal(body.reasoning?.effort ?? body.output_config?.effort ?? body.generation_config?.thinking_level, 'low');
    if (provider !== 'anthropic') assert.ok(body.store && body.background);
    const receipt = JSON.parse(read('run-receipt.json'));
    assert.equal(receipt.credential.variable, variable);
    assert.ok(read(receipt.rawResponse.artifact).length);
    const [entry] = JSON.parse(read('review-manifest.json')).entries;
    assert.ok(read(entry.bundle).length);
    assert.ok(read(entry.analyses[0].replay).length);
    assertKeyAbsent(out, key);
  });
}

test('dry runs require no credentials and distinguish the alternative billing paths', t => {
  for (const provider of ['anthropic', 'anthropic-keychain', 'openai', 'google', 'codex']) {
    const { run, read, directory, log } = batchCli(t, provider, []);
    assert.equal(run.status, 'prepared', log);
    const receipt = JSON.parse(read('run-receipt.json'));
    assert.equal(receipt.providerCallsMade, false);
    assert.equal(fs.existsSync(path.join(directory, 'mock.ndjson')), false);
    if (provider === 'codex') assert.equal(receipt.transport, 'codex-oauth');
    else if (provider === 'anthropic-keychain') assert.equal(receipt.credential.source, 'macOS Keychain');
    else assert.equal(receipt.credential.source, 'environment');
  }
});

test('missing keys, placeholders and missing Codex login cannot trigger another billing path', t => {
  for (const [provider, variable] of [...apiProviders, ['codex']]) {
    const { run, read, directory, log } = batchCli(t, provider, ['--run'], {
      OPENAI_API_KEY: 'dummy-unrelated-account', ...(variable ? { [variable]: provider === 'google' ? 'your_gemini_api_key_here' : '' } : {})
    });
    assert.equal(run.status, 'failed');
    if (variable) {
      assert.ok(log.includes(variable), log);
      assert.equal(run.receiptStatus, 'failed');
    }
    assert.equal(JSON.parse(read('run-receipt.json')).providerCallsMade, false);
    assert.equal(fs.existsSync(path.join(directory, 'mock.ndjson')), false);
  }
});

test('paid OpenAI rejects subscription-only settings before sending a request', t => {
  for (const args of [['--effort', 'ultra'], ['--model', 'openai:gpt-6.3-astra'], ['--model', 'google:gemini-4-neon']]) {
    const { run, directory } = batchCli(t, 'openai', ['--run', ...args], { OPENAI_API_KEY: 'dummy-key' });
    assert.equal(run.status, 'failed');
    assert.equal(fs.existsSync(directory), false);
  }
});

test('incomplete background results retain the output and never enter Replay', t => {
  const { run, directory, read } = batchCli(t, 'google', ['--run'], {
    GEMINI_API_KEY: 'dummy-key', BATCH_TEST_STATUS: 'incomplete'
  });
  assert.equal(run.status, 'failed');
  assert.equal(run.receiptStatus, 'failed');
  assert.ok(read('output.txt').length);
  assert.equal(fs.existsSync(path.join(directory, 'review-manifest.json')), false);
});

test('a provider rejecting a key cannot copy it to the batch or trigger a fallback', t => {
  for (const [provider, variable] of apiProviders) {
    const key = 'rejected-dummy-credential';
    const { run, read, out } = batchCli(t, provider, ['--run'], {
      [variable]: key, BATCH_TEST_STATUS: 'unauthorized'
    });
    assert.equal(run.status, 'failed');
    assert.equal(run.receiptStatus, 'failed');
    assert.equal(read('mock.ndjson').trim().split('\n').length, 1);
    assertKeyAbsent(out, key);
  }
});
