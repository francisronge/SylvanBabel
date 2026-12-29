// Preloaded in the batch subprocesses. No request can reach the network.
import fs from 'node:fs';
import path from 'node:path';
import { restateAsSpellout } from './spelloutPayload.mjs';

const fixture = JSON.parse(fs.readFileSync(new URL('../../fixtures/raw/mia-laughed.xbar.json', import.meta.url)));
const text = JSON.stringify(restateAsSpellout(fixture.payload, fixture.sentence));
const stream = () => [
  { type: 'message_start', message: { id: 'm1', model: 'claude-opus-5-6' } },
  { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } },
  { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text } },
  { type: 'message_delta', delta: { stop_reason: 'end_turn' } },
  { type: 'message_stop' }
].map(event => `data: ${JSON.stringify(event)}\n\n`).join('');

globalThis.fetch = async (url, options) => {
  const { headers, method, body } = options;
  const auth = headers.Authorization ?? headers['x-goog-api-key'] ?? headers['x-api-key'];
  const output = process.argv[process.argv.indexOf('--out') + 1];
  fs.appendFileSync(path.join(output, 'mock.ndjson'), JSON.stringify({
    url, method, body, correctKey: auth === process.env.EXPECTED_BATCH_AUTH
  }) + '\n');
  if (process.env.BATCH_TEST_STATUS === 'unauthorized') return new Response(auth, { status: 401 });
  if (headers['x-api-key']) return new Response(stream());
  if (method === 'POST') return Response.json({ id: 'job1', status: 'queued' });
  return Response.json({ id: 'job1', status: process.env.BATCH_TEST_STATUS || 'completed',
    ...(headers.Authorization
      ? { output: [{ content: [{ type: 'output_text', text }] }] }
      : { steps: [{ type: 'model_output', content: [{ type: 'text', text }] }] })
  });
};
