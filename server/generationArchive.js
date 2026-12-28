import { createHmac, randomUUID } from 'node:crypto';
import { gzipSync } from 'node:zlib';

/**
 * The Generation Archive: every parse that public Babel's
 * hosted function finishes, successful or failed, kept as one compressed JSON
 * record that is never changed. It is research infrastructure, not the
 * visitor's Library, and docs/privacy.md promises what it holds: the sentence and
 * what Babel and the model made of it, with no IP address, visitor hash, parse
 * ticket or anything else that could link a record to a person.
 *
 * A record is laid out like a qualification run's bundle.json (`request` and
 * `response`), so scripts/buildReplayReview.mjs reads a pulled archive as it
 * reads a saved batch.
 *
 * Money: the bucket's free tier is 10 GB. Babel counts the bytes it has stored
 * in the shared counter store and stops archiving at `capBytes` (9 GB), so the
 * archive can never be billed (Francis, 5 Nov 2026: "I don't want to spend any
 * real money on this"). Without the counter store it does not archive at all.
 */

export const ARCHIVE_RECORD_VERSION = 1;
export const ARCHIVE_CAP_BYTES = 9_000_000_000;
export const ARCHIVE_BYTES_KEY = 'babel:archive:bytes';
// The counter store gives every key an expiry; ten years is longer than this
// count will be needed.
const ARCHIVE_BYTES_TTL_SECONDS = 10 * 365 * 24 * 60 * 60;

const day = (time) => new Date(time).toISOString().slice(0, 10);

// Only the research copy drops these identifiers. The browser still receives
// its original generation receipt, including the run ID for diagnostics.
const archiveResult = (result) => {
  const record = result.generationRecord;
  if (!record?.outcome) return result;
  const { runId, attempts, ...outcome } = record.outcome;
  if (Array.isArray(attempts)) {
    outcome.attempts = attempts.map(({ responseId, ...receipt }) => receipt);
  }
  return { ...result, generationRecord: { ...record, outcome } };
};

/** The archive's record for one finished parse. `outcome` is { response } or { failure }. */
export const buildArchiveRecord = ({ id, archivedAt, request, outcome, commit }) => ({
  archiveVersion: ARCHIVE_RECORD_VERSION,
  id,
  archivedAt: new Date(archivedAt).toISOString(),
  outcome: outcome.response ? 'parsed' : 'failed',
  request: {
    sentence: request.sentence,
    framework: request.framework,
    modelId: request.modelId,
    settings: request.settings ?? {}
  },
  ...(outcome.response ? { response: archiveResult(outcome.response) } : { failure: archiveResult(outcome.failure) }),
  babel: { commit: commit || null }
});

/**
 * `store` writes objects (server/archiveStore.js); `counter` is the shared
 * counter store. `record()` never throws: the archive must not break a parse.
 * It answers what happened: 'archived', 'already' (this generation's record
 * exists), 'full', 'unavailable' (no counter store) or 'failed'.
 */
export const createGenerationArchive = ({ store, counter, idKey, capBytes = ARCHIVE_CAP_BYTES, now = Date.now, newId = randomUUID, commit = null, log = console.error }) => ({
  async record({ request, outcome, responseId, startedAt }) {
    if (!counter) {
      log('[archive] not archiving: no shared counter store to keep the archive under its cap');
      return 'unavailable';
    }
    const archivedAt = now();
    // Completion and later pickups must name the same object without storing
    // the pickup ID. The ticket key stays stable for the ticket's lifetime.
    const id = responseId && idKey
      ? createHmac('sha256', idKey).update(`babel-archive-v1:${responseId}`).digest('hex')
      : newId();
    const body = gzipSync(JSON.stringify(buildArchiveRecord({ id, archivedAt, request, outcome, commit })));
    const key = `parses/${day(startedAt ?? archivedAt)}/${id}.json.gz`;
    let reserved = false;
    try {
      const total = await counter.add(ARCHIVE_BYTES_KEY, body.length, ARCHIVE_BYTES_TTL_SECONDS);
      reserved = true;
      if (total > capBytes) {
        log(`[archive] FULL: the archive has reached its ${capBytes}-byte cap and is no longer saving parses`);
        await counter.add(ARCHIVE_BYTES_KEY, -body.length, ARCHIVE_BYTES_TTL_SECONDS);
        return 'full';
      }
      await store.put(key, body, 'application/gzip');
      return 'archived';
    } catch (error) {
      // Only the bucket's refusal (a 4xx answer) proves nothing was stored. An
      // upload whose answer was lost or that failed on R2's side may be in the
      // bucket, so its bytes stay counted: the count may run high, never low.
      const refused = Number.isInteger(error?.status) && error.status >= 400 && error.status < 500;
      if (reserved && refused) await counter.add(ARCHIVE_BYTES_KEY, -body.length, ARCHIVE_BYTES_TTL_SECONDS).catch(() => {});
      if (error?.status === 412) return 'already';
      log(`[archive] could not archive a parse: ${error?.message || 'error'}`);
      return 'failed';
    }
  }
});
