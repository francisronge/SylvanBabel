import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { HUNDRED, HUNDRED_BOOK, HUNDRED_FOLDER } from '../services/hundredTrees.ts';
import { prepareReplay } from '../replay/prepareReplay.ts';
import * as invariants from './helpers/replayInvariants.mjs';

const rules = Object.entries(invariants)
  .filter(([name, check]) => /^check/.test(name) && !['checkInputUnchanged', 'checkOneLetterPerLabel'].includes(name))
  .map(([, check]) => check);
const folder = new URL('../public' + HUNDRED_FOLDER, import.meta.url);
const read = name => JSON.parse(readFileSync(new URL(name + '.json', folder), 'utf8'));

test('the Hexagon of Tongues holds a hundred signed trees that Replay draws without a fault', () => {
  const books = read('catalogue'), terms = read('terms');
  assert.equal(books.length, 100);
  assert.equal(new Set(books.map(book => book.sentence)).size, 100);
  assert.deepEqual(Object.keys(terms), books.map(book => book.id));
  assert.deepEqual(readdirSync(folder).sort(),
    ['catalogue', 'terms', ...books.map(book => book.id.slice(HUNDRED_BOOK.length))].map(name => name + '.json').sort());
  for (const { title, note, gallery, removedAt, ...summary } of books) {
    assert.deepEqual([title, gallery, removedAt], ['', HUNDRED.id, null]);
    assert.ok(note, summary.sentence);
    assert.ok(terms[summary.id].length, summary.sentence);
    const { entry, bundle } = read(summary.id.slice(HUNDRED_BOOK.length));
    assert.deepEqual(entry, summary);
    assert.equal(bundle.modelUsed, 'Claude Opus 5.6');
    assert.equal(bundle.analyses.length, summary.analysisCount);
    for (const { derivationStages } of bundle.analyses) {
      const record = { sentence: bundle.sentence, inputTokens: bundle.inputTokens, derivationStages };
      const replay = prepareReplay({ ...structuredClone(record), includePlayback: true });
      assert.deepEqual([...rules.flatMap(check => check(replay, record)), ...invariants.checkOneLetterPerLabel(replay)], [], bundle.sentence);
    }
  }
});
