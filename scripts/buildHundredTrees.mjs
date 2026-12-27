#!/usr/bin/env node
// Bind the hundred trees of the Library's Hexagon of Tongues.
//
//   node scripts/buildHundredTrees.mjs --runs DIR
//
// DIR holds <run>/attempts/parse/bundle.json and <run>/run-receipt.json, as
// qualification batches do. scripts/hundredTrees.json lists the runs in shelf
// order with the notes Gemini 4 Neon worded. Writes the catalogue, the words
// the search looks through, and one file for each tree.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { analysisTerms } from '../components/library/search.ts';
import { summary } from '../services/treeBankStore.ts';
import { prepareTreeBankSave } from '../services/treeBankRecords.ts';
import { HUNDRED, HUNDRED_BOOK, HUNDRED_FOLDER } from '../services/hundredTrees.ts';

const MODEL = 'Claude Opus 5.6';
const { values } = parseArgs({ options: { runs: { type: 'string' } } });
if (!values.runs) throw new Error('Name the directory of runs with --runs.');
const json = path => JSON.parse(readFileSync(path, 'utf8'));
const shelf = json(new URL('hundredTrees.json', import.meta.url));
const folder = new URL('../public' + HUNDRED_FOLDER, import.meta.url);
rmSync(folder, { recursive: true, force: true });
mkdirSync(folder, { recursive: true });
const write = (name, value) => writeFileSync(new URL(name + '.json', folder), JSON.stringify(value));

const catalogue = [], terms = {};
for (const { run, note } of shelf) {
  const { request: { sentence }, response } = json(join(values.runs, run, 'attempts/parse/bundle.json'));
  const written = json(join(values.runs, run, 'run-receipt.json')).startedAt;
  const { analyses, inputTokens, ambiguityDetected } = response;
  const bundle = {
    sentence, inputTokens, ambiguityDetected, modelUsed: MODEL,
    analyses: analyses.map(analysis => ({ ...analysis, provenance: { ...analysis.provenance, timestamp: written } })),
  };
  const id = HUNDRED_BOOK + run;
  const { work } = await prepareTreeBankSave({
    id, sentence, framework: 'minimalism', activeParseIndex: 0, bundle, createdAt: written, updatedAt: written,
  });
  const entry = summary(work);
  catalogue.push({ ...entry, title: '', note, gallery: HUNDRED.id, removedAt: null });
  terms[id] = analyses.flatMap(analysisTerms);
  write(run, { entry, bundle });
}
write('catalogue', catalogue);
write('terms', terms);
console.log(`${catalogue.length} trees in public${HUNDRED_FOLDER}`);
