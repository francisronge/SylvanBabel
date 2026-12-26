import assert from 'node:assert/strict';
import test, { describe } from 'node:test';
import * as d3 from 'd3';
import { compileRelationRenderPlan } from '../replay/relations/renderPlanCompiler.ts';
import { applyVizIds } from '../replay/displayIdentity.ts';
import { headLinkShape } from '../replay/relations/headLinkGeometry.ts';
import { nativePlaqueObstacles } from '../replay/relations/nativePlaqueSpace.ts';
import { bareMarkRects, outerLabelSide } from '../replay/relations/plaquePlacement.ts';

const leaf = (id, label, word = id) => ({ id, label, ...(word ? { word } : {}) });
const node = (id, label, ...children) => ({ id, label, children });
// She's read it: T hosts the clitic; the lower subject is silent.
const forest = [node('tp', 'TP', leaf('she', 'D'), node('tbar', 'T′', leaf('t', 'T', 's'), node('vp', 'VP',
  { ...leaf('copy', 'D', 'she'), silent: true }, node('vbar', 'V′', leaf('read', 'V'), node('dp', 'DP', leaf('it', 'D'), leaf('null', 'N', ''))))))];
const items = relation => compileRelationRenderPlan(
  [{ statement: '', stageRecord: '', relations: [relation], workspaceForest: forest }]).frames[0].items;
const claim = (relation, anchors, values = {}) => ({ relation, anchors, values });
const facets = relation => [...new Set(items(relation).map(item => item.tier2FacetId).filter(Boolean))];

describe('A head and the sister it selects', () => {
  const selection = claim('Selection', { selector: 'read', complement: 'dp' });

  test('the head carries the category of what it takes, and nothing else is drawn', () => {
    const [mark, ...rest] = items(selection);
    assert.deepEqual(rest, []);
    assert.equal(mark.plaqueStyle, 'selection');
    assert.deepEqual(mark.anchorNodeIds, ['read']);
    assert.match(mark.rows[0].label + mark.rows[0].value, /•D•/u);
  });

  test('a head and the specifier that satisfies its EPP share the notation', () => {
    const [mark] = items(claim('EPP satisfaction', { head: 't', specifier: 'she' }));
    assert.equal(mark.plaqueStyle, 'selection');
    assert.match(mark.rows[0].label + mark.rows[0].value, /•EPP•/u);
  });

  test('a head that is not its sister, a phrase, a further participant or a withheld claim draws no feature', () => {
    for (const relation of [
      claim('Selection', { selector: 't', complement: 'dp' }), claim('Selection', { selector: 'vbar', complement: 'copy' }),
      claim('Selection', { ...selection.anchors, goal: 'she' }), claim('No selection', selection.anchors),
      claim('Possible selection', selection.anchors), claim('Selection', selection.anchors, { status: 'pending' })
    ]) assert(!facets(relation).includes('selection'), JSON.stringify(relation));
  });

  test('the feature stands level with its head on the side away from its sister, and other plaques keep clear of it', () => {
    const root = d3.tree().nodeSize([300, 220])(d3.hierarchy(forest[0])), nodes = root.descendants();
    applyVizIds(root);
    const at = id => nodes.find(item => item.data.id === id);
    assert.equal(outerLabelSide(at('read')), 'left');
    assert.equal(outerLabelSide(at('dp')), 'right');
    const plan = items(selection), label = { x: 100, y: 0, width: 40, height: 50 };
    const [left] = bareMarkRects(plan, () => label, () => 'left').values();
    assert(left.x + left.width < label.x && label.x - left.x - left.width < 24);
    assert.equal(left.y + left.height / 2, 25);
    const two = [...bareMarkRects([plan[0], plan[0]], () => label, () => 'right').values()];
    assert(two[1].x >= two[0].x + two[0].width, 'a second feature stands outside the first');
    const [reserved] = nativePlaqueObstacles(plan, nodes);
    assert(reserved.x + reserved.width < at('read').x && reserved.y < at('read').y && reserved.y + reserved.height > at('read').y - 45);
  });
});

test('joined words are drawn from exactly the heads the claim names', () => {
  const relation = claim('Encliticization', { host: 'she', clitic: 't' });
  const [link, ...rest] = items(relation);
  assert.deepEqual(rest, []);
  assert.equal(link.linkStyle, 'word-building');
  assert.equal(link.label, undefined, 'no words are written on the tree');
  assert.deepEqual(link.pairs.map(pair => [pair.fromNodeId, pair.toNodeId]), [['she', 't']]);
  for (const name of ['No encliticization', 'Possible encliticization'])
    assert.deepEqual(facets({ ...relation, relation: name }), [], name);
  assert(!facets(claim('Encliticization', { host: 'copy', clitic: 't' })).includes('word-building'), 'a silent host joins no word');
});

describe('A governed trace', () => {
  test('carries the feature its governor assigns, and no arrow repeats another relation', () => {
    for (const relation of [claim('Proper government', { governor: 'read', trace: 'copy' }),
      claim('ECP satisfaction', { antecedent: 'she', trace: 'copy' })]) {
      const [mark, ...rest] = items(relation);
      assert.deepEqual(rest, [], relation.relation);
      assert.deepEqual([mark.plaqueStyle, mark.anchorNodeIds, mark.rows[0].label], ['government', ['copy'], '[+γ]']);
    }
  });

  test('a pronounced word, a further participant or a withheld claim gets no feature', () => {
    for (const relation of [claim('Proper government', { governor: 'read', governed: 'it' }),
      claim('Proper government', { governor: 'read', trace: 'copy', goal: 'she' }), claim('No proper government', { governor: 'read', trace: 'copy' }),
      claim('Possible proper government', { governor: 'read', trace: 'copy' }), claim('Licensing', { antecedent: 'she', trace: 'copy' })])
      assert(!facets(relation).includes('proper-government'), JSON.stringify(relation));
  });

  test('a trace that has not been built yet takes no space', () => {
    const plan = items(claim('Proper government', { governor: 'read', trace: 'copy' }));
    const nodes = d3.tree().nodeSize([300, 220])(d3.hierarchy(leaf('read', 'V'))).descendants();
    assert.deepEqual(nativePlaqueObstacles(plan, nodes), []);
  });
});

test('status government draws the form its governor gives, as every verb form is drawn', () => {
  const [link] = items(claim('Status government', { governor: 't', governed: 'read' }, { form: 'participle' }));
  assert.equal(link.linkStyle, 'verbal-inflection');
});

describe('A word that changes its neighbour', () => {
  const mutation = claim('Soft mutation', { trigger: 'she', target: 'dp' }, { radical: 'bit', mutated: 'it' });

  test('floats its piece after its own word, linked to the word it changes', () => {
    const drawn = relation => items(relation).filter(item => item.kind !== 'fallback' || item.drawing.marks.length);
    const [link, mark, ...rest] = drawn(mutation);
    assert.deepEqual(rest, []);
    assert.deepEqual([mark.plaqueStyle, mark.positionNodeIds, mark.rows[0].label], ['mutation', ['she'], '{L}']);
    assert.equal(link.linkStyle, 'mutation');
    assert.deepEqual(link.pairs, [{ fromNodeId: 'she', toNodeId: 'dp', positionNodeIds: ['she', 'it'] }]);
    assert.equal(drawn({ ...mutation, relation: 'Eclipsis' })[1].rows[0].label, '{E}');
  });

  test('a form the word does not have, a silent trigger, an unnamed kind or a denied claim draws none', () => {
    for (const relation of [claim('Soft mutation', mutation.anchors, { mutated: 'cat' }), { ...mutation, relation: 'Mutation' },
      claim('Soft mutation', { trigger: 'copy', target: 'dp' }, mutation.values), { ...mutation, relation: 'No soft mutation' }])
      assert(!facets(relation).includes('mutation'), JSON.stringify(relation));
  });

  test('one word spelled as another states both forms at the word, only when one is its own', () => {
    const spurious = values => claim('Spurious form', { target: 'it', trigger: 'read' }, values);
    assert(facets(spurious({ underlyingForm: 'that', surfaceForm: 'it' })).includes('pf.structured'));
    assert(!facets(spurious({ underlyingForm: 'that', surfaceForm: 'this' })).includes('pf.structured'));
  });
});

test('modification, clitic doubling and clause typing under their usual names draw what Babel already draws', () => {
  assert(facets(claim('Modification', { modified: 'vbar', modifier: 'copy' })).includes('pair-merge'));
  assert(!facets(claim('Modification', { modified: 'vbar', modifier: 'she' })).includes('pair-merge'), 'they are not sisters');
  assert(facets(claim('Clitic doubling', { double: 'dp', clitic: 't' }, { phi: '3sg' })).includes('feature-sharing'));
  assert(facets(claim('Clause typing', { typingHead: 't', clause: 'vp' }, { force: 'declarative' })).includes('plaque.structured'));
});

describe('Links between words', () => {
  const box = (x, y, width = 100, height = 50) => ({ x, y, width, height });
  const inside = (point, rect) => point.x > rect.x && point.x < rect.x + rect.width && point.y > rect.y && point.y < rect.y + rect.height;
  const a = box(0, 0), b = box(300, 40), c = box(600, 0), between = box(300, 60);

  test('the mutation arrow leaves the floating piece, passes under a word between and stops before the consonant', () => {
    const { points } = headLinkShape('mutation', [{ label: a, word: a }, { label: c, word: c }], [a, between, c]);
    assert(points[0].x > a.x + a.width && points.at(-1).x < c.x && points.at(-1).y > c.y && points.at(-1).y < c.y + c.height);
    for (const rect of [a, between, c]) assert(!points.some(point => inside(point, rect)));
  });

  test('the word bracket is square, below every word it holds, with one drop from each', () => {
    const { d, points } = headLinkShape('word-building', [a, b, c].map(rect => ({ label: rect, word: rect })), [a, b, c]);
    assert.equal(d.match(/M/gu).length, 4);
    assert.doesNotMatch(d, /[CQ]/u);
    assert(Math.max(...points.map(point => point.y)) > b.y + b.height);
    for (const rect of [a, b, c]) assert(!points.some(point => inside(point, rect)));
  });

  test('a word straight below another is passed beside, and the bracket stays below them all', () => {
    const under = box(10, 200, 80);
    const { points } = headLinkShape('word-building', [a, c].map(rect => ({ label: rect, word: rect })), [a, under, c]);
    for (const rect of [a, under, c]) assert(!points.some(point => inside(point, rect)));
    assert(Math.max(...points.map(point => point.y)) > under.y + under.height);
  });
});
