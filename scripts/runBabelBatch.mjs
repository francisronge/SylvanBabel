#!/usr/bin/env node

/**
 * Run a fixed Minimalism sentence set through one Babel qualification runner.
 *
 * This is deliberately a batch workbench, not another Babel UI. It keeps each
 * request's raw and normalized artifacts in its own directory, records one
 * manifest for the batch, and can ask the public Babel renderer to capture
 * every Replay frame of every successful analysis. It never retries a request
 * or changes a result after the provider answers.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { startBrowserTestServer } from '../tests/helpers/browserTestServer.mjs';

export const BATCH_FRAMEWORK = 'minimalism';
const repoRoot = path.resolve(import.meta.dirname, '..');

// A provider selects one billing path. Never choose an account by probing for credentials.
const anthropic = { runner: 'runAnthropicQualification.mjs', model: 'anthropic:claude-opus-5-6', effort: 'medium' };
const providers = {
  anthropic: { ...anthropic, args: ['--env-key'] },
  openai: { runner: 'runBackgroundQualification.mjs', args: ['--provider', 'openai'], model: 'openai:gpt-6.1-sol', effort: 'high' },
  google: { runner: 'runBackgroundQualification.mjs', args: ['--provider', 'google'], model: 'google:gemini-4-neon', effort: 'high' },
  'anthropic-keychain': anthropic,
  codex: { runner: 'runCodexQualification.mjs', model: 'openai:gpt-6.1-sol', effort: 'high' }
};

const providerConfig = provider => {
  if (!Object.hasOwn(providers, provider)) throw new Error(`Provider must be one of: ${Object.keys(providers).join(', ')}.`);
  return providers[provider];
};

const slug = sentence => sentence.toLowerCase().normalize('NFKD')
  .replace(/[\u0300-\u036f]/gu, '')
  .replace(/[^a-z0-9]+/gu, '-')
  .replace(/^-+|-+$/gu, '')
  .slice(0, 48) || 'sentence';

const readSentenceValue = value => {
  if (typeof value === 'string') return value.trim();
  if (value && typeof value === 'object' && typeof value.sentence === 'string') return value.sentence.trim();
  return '';
};

/** Read newline-delimited sentences or a JSON array of strings/objects. */
export const readSentenceFile = file => {
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/u, '');
  let values;
  if (path.extname(file).toLowerCase() === '.json') {
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed)) throw new Error(`Sentence JSON must be an array: ${file}`);
    values = parsed;
  } else {
    values = text.split(/\r?\n/u).map(line => line.trim())
      .filter(line => line && !line.startsWith('#'));
  }
  const sentences = values.map(readSentenceValue).filter(Boolean);
  if (!sentences.length) throw new Error(`Sentence file contains no sentences: ${file}`);
  return sentences;
};

export const makeBatchPlan = ({ sentences, provider, model, effort, out }) => {
  if (!Array.isArray(sentences) || !sentences.length) throw new Error('Provide at least one sentence.');
  providerConfig(provider);
  if (!model) throw new Error('A model is required.');
  if (!effort) throw new Error('A reasoning effort is required.');
  return sentences.map((sentence, index) => {
    const clean = readSentenceValue(sentence);
    if (!clean) throw new Error(`Sentence ${index + 1} is empty.`);
    return {
      index: index + 1,
      sentence: clean,
      directory: path.join(out, `${String(index + 1).padStart(3, '0')}-${slug(clean)}`),
      provider,
      model,
      effort,
      framework: BATCH_FRAMEWORK
    };
  });
};

const readJsonIfPresent = file => {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch { return null; }
};

const runChild = ({ command, args, cwd, logPath }) => new Promise((resolve, reject) => {
  const child = spawn(command, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
  const chunks = [];
  child.stdout.on('data', bytes => chunks.push(Buffer.from(bytes)));
  child.stderr.on('data', bytes => chunks.push(Buffer.from(bytes)));
  child.once('error', reject);
  child.once('close', (code, signal) => {
    const log = Buffer.concat(chunks);
    fs.writeFileSync(logPath, log);
    resolve({ code, signal, log: log.toString('utf8') });
  });
});

const runOne = async (plan, { execute, render, appUrl, browser, batchOutput }) => {
  const config = providerConfig(plan.provider);
  const args = [
    path.join(repoRoot, 'scripts', config.runner),
    ...(config.args || []),
    `--sentence=${plan.sentence}`,
    '--model', plan.model,
    '--effort', plan.effort,
    '--out', plan.directory,
    '--working-tree',
    ...(execute ? ['--run'] : [])
  ];
  // Qualification runners validate their request before creating their output
  // directory. Keep a log path in the batch directory so an early rejection
  // cannot mask the runner's error with ENOENT.
  const fallbackLog = path.join(batchOutput, 'runner-logs',
    `${String(plan.index).padStart(3, '0')}-${plan.provider}.log`);
  fs.mkdirSync(path.dirname(fallbackLog), { recursive: true, mode: 0o700 });
  const result = await runChild({ command: process.execPath, args, cwd: repoRoot, logPath: fallbackLog });
  let logPath = fallbackLog;
  const runnerDirectoryExists = fs.existsSync(plan.directory);
  if (runnerDirectoryExists) {
    logPath = path.join(plan.directory, 'runner.log');
    fs.copyFileSync(fallbackLog, logPath);
    fs.rmSync(fallbackLog, { force: true });
  }
  if (result.code !== 0) console.error('See', logPath);
  const receipt = readJsonIfPresent(path.join(plan.directory, 'run-receipt.json'));
  const record = {
    ...plan,
    directory: path.relative(path.dirname(plan.directory), plan.directory),
    exitCode: result.code,
    signal: result.signal,
    receiptStatus: receipt?.status || null,
    status: result.code === 0 ? (execute ? 'completed' : 'prepared') : 'failed',
    log: runnerDirectoryExists ? 'runner.log' : path.relative(batchOutput, logPath),
    captures: []
  };
  if (!render || !execute) return record;

  const reviewManifest = readJsonIfPresent(path.join(plan.directory, 'review-manifest.json'));
  for (const entry of reviewManifest?.entries || []) {
    if (!entry.bundle) continue;
    for (const analysis of entry.analyses || []) {
      const captureDir = path.join(plan.directory, 'render', entry.attemptId, `analysis-${analysis.analysisIndex + 1}`);
      fs.mkdirSync(captureDir, { recursive: true });
      const capture = await runChild({
        command: process.execPath,
        args: [
          path.join(repoRoot, 'scripts', 'captureReplayArtifact.mjs'),
          '--bundle', path.resolve(plan.directory, entry.bundle),
          '--analysis-index', String(analysis.analysisIndex),
          '--out', captureDir,
          '--app-url', appUrl,
          ...(browser ? ['--browser', browser] : [])
        ],
        cwd: repoRoot,
        logPath: path.join(captureDir, 'capture.log')
      });
      const summary = readJsonIfPresent(path.join(captureDir, 'render-summary.json'));
      record.captures.push({
        attemptId: entry.attemptId,
        analysisIndex: analysis.analysisIndex,
        directory: path.relative(path.dirname(plan.directory), captureDir),
        status: capture.code === 0 && summary?.ok === true ? 'completed' : 'failed',
        summary: 'render-summary.json',
        log: path.relative(path.dirname(plan.directory), path.join(captureDir, 'capture.log'))
      });
    }
  }
  return record;
};

export const runBatch = async ({ sentences, provider, model, effort, out, execute = false, render = false, browser = '' }) => {
  const output = path.resolve(out);
  if (fs.existsSync(output) && fs.readdirSync(output).length) throw new Error(`Batch output is not empty: ${output}`);
  fs.mkdirSync(output, { recursive: true, mode: 0o700 });
  const plans = makeBatchPlan({ sentences, provider, model, effort, out: output });
  const manifest = {
    schemaVersion: 1,
    workbench: 'babel-batch',
    framework: BATCH_FRAMEWORK,
    provider,
    model,
    effort,
    execute,
    render,
    startedAt: new Date().toISOString(),
    sentenceCount: plans.length,
    runs: []
  };
  fs.writeFileSync(path.join(output, 'batch.json'), `${JSON.stringify(manifest, null, 2)}\n`);

  let server;
  try {
    if (render) {
      if (!execute) throw new Error('--render requires --run.');
      server = await startBrowserTestServer({ root: repoRoot });
    }
    for (const plan of plans) {
      const record = await runOne(plan, { execute, render, appUrl: server?.url || '', browser, batchOutput: output });
      manifest.runs.push(record);
      fs.writeFileSync(path.join(output, 'batch.json'), `${JSON.stringify(manifest, null, 2)}\n`);
      console.log(`${record.status}: ${plan.sentence}`);
    }
  } finally {
    await server?.close();
  }
  manifest.completedAt = new Date().toISOString();
  manifest.success = manifest.runs.every(run => run.status !== 'failed'
    && run.captures.every(capture => capture.status === 'completed'));
  fs.writeFileSync(path.join(output, 'batch.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  if (!manifest.success) process.exitCode = 1;
  return manifest;
};

const help = `Babel headless batch workbench

  npm run babel:batch -- --sentences FILE --provider anthropic --model anthropic:claude-opus-5-6 --effort medium --out DIR

--provider anthropic (default), openai or google uses ANTHROPIC_API_KEY, OPENAI_API_KEY or GEMINI_API_KEY.
Use anthropic-keychain for the macOS Babel Anthropic API item or codex for ChatGPT login.
FILE is newline-delimited text or a JSON array of strings.
Without --run Babel only prepares requests. --run bills the selected account.
--render captures every Replay frame through public Babel. No retries or credential fallback.`;

const main = async () => {
  process.umask(0o077);
  const { values } = parseArgs({ options: {
    sentences: { type: 'string' }, sentence: { type: 'string', multiple: true },
    provider: { type: 'string', default: 'anthropic' }, model: { type: 'string' },
    effort: { type: 'string' }, out: { type: 'string' }, run: { type: 'boolean', default: false },
    render: { type: 'boolean', default: false }, browser: { type: 'string' }, help: { type: 'boolean', default: false }
  } });
  if (values.help) { console.log(help); return; }
  if (!values.out) throw new Error('--out must name a new artifact directory.');
  const fileSentences = values.sentences ? readSentenceFile(path.resolve(values.sentences)) : [];
  const sentences = [...fileSentences, ...(values.sentence || [])];
  const provider = values.provider;
  const defaults = providerConfig(provider);
  const model = values.model ?? defaults.model;
  const effort = values.effort ?? defaults.effort;
  await runBatch({ sentences, provider, model, effort, out: values.out, execute: values.run, render: values.render, browser: values.browser || '' });
};

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error.message || error); process.exitCode = 1; });
}
