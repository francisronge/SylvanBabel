import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { hashQualificationBytes, stableQualificationJson } from './run.js';
import { writeSpelloutAttempts } from './spelloutArtifacts.js';
import { describeInputTokenization } from '../server/babelParser/generationRecord.js';

const repoRoot = path.resolve(import.meta.dirname, '..');

// Both API runners load Babel's local environment through modelRuntime and routeConfig.
const requireEnvironmentKey = variable => {
  const key = process.env[variable]?.trim();
  if (!key || /^your_.*_api_key_here$/iu.test(key) || /\s/u.test(key)) {
    throw new Error(`Set ${variable} in the environment or a local .env file before using --run.`);
  }
  return key;
};

/** Prepare private, reproducible artifacts before looking up credentials or making a request. */
export const prepareApiRun = ({ values, body, selection, framework, transport, ...metadata }) => {
  if (!values.out) throw new Error('--out must name a new artifact directory.');
  const outputPath = path.resolve(values.out);
  process.umask(0o077);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.mkdirSync(outputPath, { mode: 0o700 });
  const writeJson = (name, value) => fs.writeFileSync(path.join(outputPath, name), stableQualificationJson(value));
  const requestBytes = Buffer.from(JSON.stringify(body), 'utf8');
  fs.writeFileSync(path.join(outputPath, 'request.json'), requestBytes);
  execFileSync(process.execPath, [path.join(repoRoot, 'scripts/captureContractFingerprint.mjs'),
    '--out', path.join(outputPath, 'contract.manifest.json'), '--label', `${transport}-babel-only`,
    ...(values['working-tree'] ? ['--allow-working-tree'] : [])
  ], { cwd: repoRoot, stdio: ['ignore', 'ignore', 'inherit'] });
  const contract = JSON.parse(fs.readFileSync(path.join(outputPath, 'contract.manifest.json'), 'utf8'));
  const receipt = {
    schemaVersion: 1, transport, ...metadata,
    request: { sentence: values.sentence, framework, inputTokenization: describeInputTokenization(), model: selection },
    requestBody: { artifact: 'request.json', sha256: hashQualificationBytes(requestBytes) },
    contract, modelFallbacks: 'none requested', agentContext: false, providerCallsMade: false, status: 'prepared'
  };
  writeJson('run-receipt.json', receipt);
  console.log(`Exact Babel request saved: ${path.join(outputPath, 'request.json')}`);

  const processOutput = text => {
    const start = performance.now();
    const written = writeSpelloutAttempts({ outputPath, sentence: values.sentence, framework, model: selection, text });
    receipt.processingDurationMs = Math.round((performance.now() - start) * 1000) / 1000;
    receipt.attempts = written.map(({ reviewEntry, receipt }) => ({ attemptId: reviewEntry.attemptId, outcome: receipt.outcome }));
    writeJson('review-manifest.json', { schemaVersion: 1, entries: written.map(item => item.reviewEntry) });
    for (const { attemptId, outcome } of receipt.attempts) {
      console.log(`Babel processing (${attemptId}): ${outcome.status}`);
      if (outcome.status === 'failed') process.exitCode = 1;
    }
  };
  const readApiKey = readKeychain => {
    try {
      return receipt.credential.source === 'environment'
        ? requireEnvironmentKey(receipt.credential.variable) : readKeychain();
    } catch (error) {
      receipt.status = 'failed';
      receipt.failure = { phase: 'credentials' };
      writeJson('run-receipt.json', receipt);
      throw error;
    }
  };
  return { outputPath, writeJson, receipt, processOutput, readApiKey };
};
