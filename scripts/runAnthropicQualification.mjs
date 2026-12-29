import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { Agent } from 'undici';

import { buildAnthropicQualificationRequest, readAnthropicApiKey, requestAnthropicQualification,
  ANTHROPIC_API_VERSION, ANTHROPIC_MESSAGES_URL, DEFAULT_ANTHROPIC_KEYCHAIN_SERVICE,
  QUALIFICATION_FRAMEWORK } from '../contractQualification/anthropicApi.js';
import { prepareApiRun } from '../contractQualification/apiRun.js';
import { hashQualificationBytes, stableQualificationJson } from '../contractQualification/run.js';
import { createQualificationTelemetry, qualificationTransportError } from '../contractQualification/telemetry.js';
import { createTransportDiagnostics } from '../contractQualification/transportDiagnostics.js';
import { estimateApiTokenCost } from '../contractQualification/apiCost.js';

const { values } = parseArgs({ options: {
  sentence: { type: 'string' }, model: { type: 'string' },
  effort: { type: 'string' }, out: { type: 'string' }, 'keychain-service': { type: 'string' }, 'env-key': { type: 'boolean' },
  'working-tree': { type: 'boolean', default: false },
  run: { type: 'boolean', default: false }, help: { type: 'boolean', default: false }
} });

if (values.help) {
  console.log(`Babel-only generation through the Anthropic Messages API.
  --sentence TEXT
  [--model anthropic:claude-opus-5-6|anthropic:claude-opus-5-5|anthropic:claude-opus-5|anthropic:claude-fable-5-1|anthropic:claude-fable-5-2]
  --out NEW_DIRECTORY [--effort medium] [--keychain-service NAME | --env-key] [--run]
Without --run, only saves the exact request and contract fingerprint; no key or network access.
Each invocation makes at most one request. No retries, model fallbacks, tools or agent context.
The default is Claude Opus 5.6 at medium effort, as public Babel sends. The API key is read from the macOS Keychain
item "${DEFAULT_ANTHROPIC_KEYCHAIN_SERVICE}"; usage is billed to that key's Console organization.
Use --env-key to read ANTHROPIC_API_KEY instead. Neither source falls back to the other.
Requires committed contract sources unless --working-tree explicitly fingerprints current sources.
Build Replay review with:
  npm run qualification:review -- --run NEW_DIRECTORY`);
  process.exit(0);
}

const { body, selection } = buildAnthropicQualificationRequest(values);
if (values['env-key'] && values['keychain-service'] !== undefined) throw new Error('Choose one Anthropic credential source.');
const keychainService = values['keychain-service'] || DEFAULT_ANTHROPIC_KEYCHAIN_SERVICE;
const { outputPath, writeJson, receipt, processOutput, readApiKey } = prepareApiRun({
  values, body, selection, framework: QUALIFICATION_FRAMEWORK,
  transport: 'anthropic-api', endpoint: ANTHROPIC_MESSAGES_URL, anthropicVersion: ANTHROPIC_API_VERSION,
  transportDifferencesFromBabelRoute: { stream: "true; Babel's Anthropic route waits for one non-streaming response" },
  credential: values['env-key'] ? { source: 'environment', variable: 'ANTHROPIC_API_KEY' }
    : { source: 'macOS Keychain', service: keychainService },
  billing: 'Claude Console organization of the API key; the actual charge is shown in the Console'
});

if (values.run) {
  const apiKey = readApiKey(() => readAnthropicApiKey({ service: keychainService }));
  const controller = new AbortController();
  const dispatcher = new Agent({ headersTimeout: 0, bodyTimeout: 0 });
  const rawPath = path.join(outputPath, 'response.sse');
  fs.writeFileSync(rawPath, '');
  receipt.startedAt = new Date().toISOString();
  receipt.status = 'request-started';
  receipt.providerCallsMade = true;
  receipt.client = { node: process.version, fetchUndici: process.versions.undici,
    headersTimeoutMs: 0, bodyTimeoutMs: 0, retries: 0 };
  receipt.diagnostics = { artifact: 'transport-diagnostics.ndjson', schemaVersion: 1 };
  writeJson('run-receipt.json', receipt);
  const start = performance.now();
  const telemetry = createQualificationTelemetry();
  const diagnostics = createTransportDiagnostics({ directory: outputPath,
    endpoint: ANTHROPIC_MESSAGES_URL, client: receipt.client, snapshot: () => telemetry.snapshot() });
  const cancelInt = () => { diagnostics.signal('SIGINT'); controller.abort(); };
  const cancelTerm = () => { diagnostics.signal('SIGTERM'); controller.abort(); };
  process.once('SIGINT', cancelInt);
  process.once('SIGTERM', cancelTerm);
  for (const type of ['connect', 'disconnect', 'connectionError']) {
    dispatcher.on(type, (_origin, _targets, error) => {
      telemetry.connection(type, error); diagnostics.connection(type, error);
    });
  }
  let runnerPhase = 'request';
  try {
    const result = await requestAnthropicQualification({ body, apiKey, dispatcher, signal: controller.signal,
      onBytes: chunk => { telemetry.bytes(chunk); fs.appendFileSync(rawPath, chunk); diagnostics.observe(); },
      onHeaders: headers => { telemetry.headers(); writeJson('response-headers.json', headers); diagnostics.headers(headers); },
      onEvent: event => { telemetry.event(event); diagnostics.observe(); },
      onLifecycle: event => diagnostics.lifecycle(event)
    });
    runnerPhase = 'archive-result';
    const { text, ...transportResult } = result;
    fs.writeFileSync(path.join(outputPath, 'output.txt'), text);
    const rawBytes = fs.readFileSync(rawPath);
    Object.assign(receipt, {
      completedAt: new Date().toISOString(), durationMs: Math.round(performance.now() - start),
      status: result.status, result: transportResult,
      apiTokenCostEstimate: { ...estimateApiTokenCost(result.response?.model ?? body.model, result.response?.usage),
        kind: 'estimated-api-charge' },
      rawResponse: { artifact: 'response.sse', byteLength: rawBytes.length, sha256: hashQualificationBytes(rawBytes) },
      output: { artifact: 'output.txt', sha256: hashQualificationBytes(Buffer.from(text, 'utf8')) }
    });
    // Incomplete transport must never enter delimiter repair or masquerade as a complete analysis.
    if (result.status === 'completed') {
      runnerPhase = 'babel-processing';
      processOutput(text);
    } else {
      process.exitCode = 1;
      console.error(result.error);
    }
    console.log(`Transport: ${result.status}. Artifacts: ${outputPath}`);
  } catch (error) {
    diagnostics.lifecycle({ type: 'runner-failure', phase: runnerPhase,
      ...qualificationTransportError(error) });
    throw error;
  } finally {
    const telemetryBytes = Buffer.from(stableQualificationJson(telemetry.snapshot()));
    fs.writeFileSync(path.join(outputPath, 'telemetry.json'), telemetryBytes);
    receipt.telemetry = { artifact: 'telemetry.json', sha256: hashQualificationBytes(telemetryBytes) };
    writeJson('run-receipt.json', receipt);
    process.removeListener('SIGINT', cancelInt);
    process.removeListener('SIGTERM', cancelTerm);
    try { await dispatcher.close(); } finally { diagnostics.close(); }
  }
}
