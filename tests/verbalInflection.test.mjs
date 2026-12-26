import assert from 'node:assert/strict';
import test, { describe } from 'node:test';
import { compileRelationRenderPlan } from '../replay/relations/renderPlanCompiler.ts';
import * as d3 from 'd3';
import { scopeOutline } from '../replay/relations/scopeOutline.ts';
import { scopeCuts, withScopeRoom } from '../replay/scopeRoom.ts';
import { headWordNodeId } from '../replay/relations/verbalInflectionEvidence.ts';
import { verbalInflectionCurve } from '../replay/relations/verbalInflectionGeometry.ts';

const leaf = (id, label, word = id) => ({ id, label, ...(word ? { word } : {}) });
// They have [eaten the pig]; v has joined its verb and has no word of its own.
const forest = [{ id: 'tp', label: 'TP', children: [leaf('t', 'T', ''), { id: 'perfp', label: 'PerfP', children: [
  leaf('have', 'Perf'), { id: 'vp', label: 'vP', children: [leaf('they', 'D'), { id: 'vbar', label: 'v′', children: [
    { id: 'complex', label: 'v', children: [leaf('eaten', 'V'), leaf('v', 'v', '')] },
    { id: 'low', label: 'VP', children: [{ ...leaf('copy', 'V', 'eaten'), silent: true }, leaf('pig', 'N')] }
  ] }] }] }] }];
const items = relation => compileRelationRenderPlan([{ statement: '', stageRecord: '', relations: [relation], workspaceForest: forest }])
  .frames[0].items;
const drawn = relation => items(relation).filter(item => item.tier2FacetId).map(item => item.tier2FacetId);

describe('One verbal head gives another its form', () => {
  const relation = { relation: 'Agree (inflection)', anchors: { valuer: 'have', valued: 'v' }, values: { Infl: 'perfect participle' } };

  test('the curve joins exactly the two heads, states the form, and is drawn at the verb the silent head joined', () => {
    const original = structuredClone(relation), [curve, ...rest] = items(relation);
    assert.deepEqual(rest, []);
    assert.equal(curve.linkStyle, 'verbal-inflection');
    assert.equal(curve.label, undefined, 'the form is stated in the stage record, never written on the tree');
    assert.deepEqual(curve.pairs, [{ fromNodeId: 'have', toNodeId: 'v', positionNodeIds: ['have', 'eaten'] }]);
    assert.deepEqual(relation, original);
  });

  test('a nominal, a phrase, a missing form or a claim that withholds itself draws no curve', () => {
    for (const changed of [
      { ...relation, anchors: { valuer: 'have', valued: 'they' } },
      { ...relation, anchors: { valuer: 'have', valued: 'vp' } },
      { ...relation, anchors: { valuer: 'have', valued: 'missing' } },
      { ...relation, anchors: { ...relation.anchors, goal: 'they' } },
      { ...relation, values: {} },
      { ...relation, values: { status: 'pending', Infl: 'perfect participle' } },
      { ...relation, relation: 'No inflection' }, { ...relation, relation: 'Required inflection' },
      { relation: 'Selection', anchors: { selector: 'have', selected: 'v' }, values: { category: 'v' } }
    ]) assert(!drawn(changed).includes('verbal-inflection'), JSON.stringify(changed));
  });

  test('an auxiliary keeps its own tense apart from the form it gives', () => {
    const plan = items({ relation: 'Auxiliary form licensing', anchors: { auxiliary: 'have', lexicalVerb: 'eaten' },
      values: { tense: 'present', form: 'participle' } });
    assert(plan.some(item => item.linkStyle === 'verbal-inflection'));
  });

  test('a head complex with no word, or with two, gives no other place to draw at', () => {
    const nodes = tree => { const all = new Map(); (function visit(node) { all.set(node.id, node); node.children?.forEach(visit); })(tree); return all; };
    const complex = words => nodes({ id: 'c', label: 'v', children: [leaf('v', 'v', ''), ...words.map(word => leaf(word, 'V'))] });
    assert.equal(headWordNodeId('v', complex([])), 'v');
    assert.equal(headWordNodeId('v', complex(['one', 'two'])), 'v');
    assert.equal(headWordNodeId('v', complex(['one'])), 'one');
    assert.equal(headWordNodeId('v', nodes({ id: 'p', label: 'vP', children: [leaf('v', 'v', ''), leaf('noun', 'N')] })), 'v');
  });
});

describe('Inflection curve', () => {
  const box = (x, y, width = 100, height = 50) => ({ x, y, width, height });
  const inside = (point, rect) => point.x > rect.x && point.x < rect.x + rect.width && point.y > rect.y && point.y < rect.y + rect.height;

  test('it leaves under the higher head, ends beside the lower one, and crosses neither its label nor a word on the way', () => {
    const from = box(0, 0), to = box(600, 500), word = box(280, 480);
    for (const labels of [[from, to], [from, to, word]]) {
      const { points } = verbalInflectionCurve({ label: from, word: null }, { label: to, word: null }, labels);
      assert(points[0].y > from.y + from.height);
      assert(Math.hypot(points.at(-1).x - (to.x + 50), points.at(-1).y - (to.y + 25)) < 90);
      for (const label of labels) assert(!points.some(point => inside(point, label)));
    }
  });
});

describe('Scope box', () => {
  const rect = (x, y, width = 60, height = 40) => ({ x, y, width, height });

  test('it is one rectangle around the whole scope, wider around a scope boxed inside it and narrower beside a close word', () => {
    const domain = [rect(300, 0), rect(0, 300), rect(600, 300)];
    assert.deepEqual(scopeOutline(domain, []), { x: -34, y: -34, width: 728, height: 414 });
    assert.deepEqual(scopeOutline(domain, [], 1), { x: -58, y: -34, width: 776, height: 438 });
    assert.equal(scopeOutline(domain, [rect(-100, 0)]).x, -24);
    assert.equal(scopeOutline(domain, [rect(300, -70)]).y, -18, 'a word just above keeps clear of the top edge');
  });

  // Two frames: the phrase waiting beside the scope, then merged over it.
  const operator = (canvasOf, at) => {
    const node = (id, children) => ({ id, label: id, ...(children ? { children } : { word: id }) });
    const vP = node('vP', [node('D'), node('V')]), phrase = node('subject', [node('name'), node('particle')]);
    const waiting = { id: 'forest', label: '', replayOrigin: { kind: 'workspace' }, children: [phrase, vP] };
    const canvases = [waiting, canvasOf(phrase, vP)];
    const points = new Map(canvases.map(canvas => [canvas, new Map(d3.hierarchy(canvas).descendants()
      .map(item => [item.data.id, { x: at[item.data.id] ?? 0, y: item.depth * 220 }]))]));
    const label = id => [id, [{ kind: 'category', text: id, indices: [] }]];
    const cell = { x: -30, y: -40, width: 60, height: 40 };
    const cuts = scopeCuts(canvases.map(replayCanvasData => ({ replayCanvasData })), step => [points.get(step.replayCanvasData), [1000, 1000]],
      { frames: [{ items: [{ kind: 'domain-mark', domainStyle: 'scope', rootNodeId: 'vP' }] }] },
      new Map(canvases.map(canvas => [canvas, new Map(Object.keys(at).map(label))])), () => ({ ...cell, cell }));
    return canvases.map(canvas => {
      const moved = withScopeRoom(canvas, points.get(canvas), cuts);
      return Object.fromEntries([...moved].map(([id, point]) => [id, point.x - points.get(canvas).get(id).x]).filter(([id, by]) => by && id !== 'forest'));
    });
  };

  test('a phrase standing over its scope moves outward whole, by the same amount before and after it merges', () => {
    const [waiting, merged] = operator((phrase, vP) => ({ id: 'TP', label: 'TP', children: [phrase, vP] }),
      { TP: 200, subject: 100, name: 0, particle: 200, vP: 300, D: 200, V: 400 });
    assert.deepEqual(waiting, { subject: -116, name: -116, particle: -116 });
    assert.deepEqual(merged, { ...waiting, TP: -58 }, 'the mother stays centred and the scope stays put');
  });

  test('a phrase with room for the box, or standing wholly above it, stays where it is', () => {
    const at = { TP: 200, subject: 0, name: -100, particle: 80, vP: 300, D: 200, V: 400 };
    const merge = (phrase, vP) => ({ id: 'TP', label: 'TP', children: [phrase, vP] });
    assert.deepEqual(operator(merge, at), [{}, {}]);
    const lower = (phrase, vP) => ({ id: 'TP', label: 'TP', children: [phrase, { id: 'T1', label: 'T1', children: [{ id: 'NegP', label: 'NegP', children: [vP] }] }] });
    assert.deepEqual(operator(lower, { ...at, T1: 300, NegP: 300, particle: 200 }), [{}, {}]);
  });

  test('a claim naming an operator and its scope draws the box around the scope alone', () => {
    const relation = { relation: 'Scope', anchors: { negation: 't', scope: 'vp' } };
    const mark = items(relation).find(item => item.kind === 'domain-mark');
    assert.equal(mark?.domainStyle, 'scope');
    assert.equal(mark.rootNodeId, 'vp');
    for (const name of ['No scope', 'Possible scope']) assert(!drawn({ ...relation, relation: name }).includes('scope.region'), name);
    assert(!drawn({ ...relation, anchors: { negation: 't', scope: 'pig' } }).includes('scope.region'));
  });
});
