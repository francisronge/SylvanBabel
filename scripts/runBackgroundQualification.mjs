// One API generation per sentence. The shared runtime polls only the job it created.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { prepareApiRun } from '../contractQualification/apiRun.js';
import { hashQualificationBytes } from '../contractQualification/run.js';
import { estimateApiTokenCost } from '../contractQualification/apiCost.js';
import { qualificationTransportError } from '../contractQualification/telemetry.js';
import { buildOpenAIRequestBody, generateOpenAIStructuredContent,
  buildGeminiRequestBody, generateGeminiStructuredContent } from '../server/babelParser/modelRuntime.js';
import { resolveGenerationModelSelection } from '../server/babelParser/researchModelCatalog.js';
import { buildSystemInstruction } from '../server/babelParser/systemInstruction.js';
import { buildParseContentsPrompt } from '../server/babelParser/prompts.js';

const { values } = parseArgs({ options: {
  provider: { type: 'string' }, sentence: { type: 'string' }, model: { type: 'string' },
  effort: { type: 'string' }, out: { type: 'string' }, 'working-tree': { type: 'boolean' }, run: { type: 'boolean' }
} });
const routes = {
  openai: {
    variable: 'OPENAI_API_KEY', effort: 'reasoning.effort', endpoint: 'https://api.openai.com/v1/responses',
    build: buildOpenAIRequestBody, generate: generateOpenAIStructuredContent
  },
  google: {
    variable: 'GEMINI_API_KEY', effort: 'generation_config.thinking_level',
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/interactions',
    build: buildGeminiRequestBody, generate: generateGeminiStructuredContent
  }
};
const { provider, sentence, model, effort } = values;
if (!Object.hasOwn(routes, provider)) throw new Error('Choose openai or google.');
if (!sentence?.trim()) throw new Error('A sentence is required.');
const route = routes[provider];
const framework = 'minimalism';
// The paid Responses API and Codex subscription have different models, efforts and storage policies.
const selection = resolveGenerationModelSelection(model, { [route.effort]: effort });
if (selection.provider !== provider) throw new Error(`The ${provider} runner requires a ${provider} model.`);
const request = {
  model: selection.providerModel, contents: buildParseContentsPrompt(sentence),
  systemInstruction: buildSystemInstruction(framework), reasoningEffort: selection.nativeSettings[route.effort],
  maxOutputTokens: selection.requestPolicy.maxOutputTokens, background: selection.requestPolicy.background
};
const { outputPath, writeJson, receipt, processOutput, readApiKey } = prepareApiRun({
  values, body: route.build(request), selection, framework, transport: `${provider}-api`, endpoint: route.endpoint,
  credential: { source: 'environment', variable: route.variable }, billing: 'API key account'
});

if (values.run) {
  const apiKey = readApiKey();
  const controller = new AbortController();
  const cancel = () => controller.abort();
  process.once('SIGINT', cancel);
  process.once('SIGTERM', cancel);
  receipt.startedAt = new Date().toISOString();
  receipt.status = 'request-started';
  receipt.providerCallsMade = true;
  writeJson('run-receipt.json', receipt);
  const start = performance.now();
  const archive = (artifact, value) => {
    const bytes = Buffer.from(value);
    fs.writeFileSync(path.join(outputPath, artifact), bytes);
    return { artifact, byteLength: bytes.length, sha256: hashQualificationBytes(bytes) };
  };
  let phase = 'request';
  try {
    const generation = await route.generate({ ...request, apiKey, abortSignal: controller.signal });
    phase = 'archive';
    const { rawProviderResponse, text, status, candidates } = generation;
    receipt.rawResponse = archive('response.json', rawProviderResponse);
    receipt.output = archive('output.txt', text);
    const { id, model: returnedModel, usage } = JSON.parse(rawProviderResponse);
    const finishReason = candidates[0].finishReason;
    receipt.result = { status, responseId: id, response: { model: returnedModel, usage }, finishReason };
    receipt.apiTokenCostEstimate = { ...estimateApiTokenCost(returnedModel ?? request.model, usage), kind: 'estimated-api-charge' };
    if (status === 'completed' && text.trim()) {
      phase = 'babel-processing';
      receipt.status = 'completed';
      processOutput(text);
    } else {
      receipt.status = 'failed';
      console.error(`No complete analysis from ${provider} (${finishReason}).`);
      process.exitCode = 1;
    }
  } catch (error) {
    // HTTP errors can echo keys. Retain the status and diagnostics, never the error message.
    receipt.status = controller.signal.aborted ? 'interrupted' : 'failed';
    receipt.failure = { phase, ...qualificationTransportError(error), httpStatus: error.status, finishReason: error.finishReason };
    if (error.completedStopState && error.responseBody && !error.responseBody.includes(apiKey)) {
      receipt.rawResponse = archive('response.json', error.responseBody);
    }
    console.error(`${provider} generation ${receipt.status}`, receipt.failure);
    process.exitCode = 1;
  } finally {
    receipt.completedAt = new Date().toISOString();
    receipt.durationMs = Math.round(performance.now() - start);
    writeJson('run-receipt.json', receipt);
    process.removeListener('SIGINT', cancel);
    process.removeListener('SIGTERM', cancel);
  }
}
