import type { SyntaxNode } from '../../types.ts';
import { readCategoryLabel } from '../categoryLabel.ts';
import { scopeEvidence, uniqueCurrentOwners, type EvidenceScope } from './evidenceScopes.ts';
import { establishesAssignment } from './outcomeResolver.ts';
import type { Tier2AuthoredEvidenceEntry, Tier2FacetEvidence } from './tier2FacetTypes.ts';
import { claimDeniesOrWithholds, namedThematicRole, normalizeTier2Synonym, titleWithholds } from './tier2Synonyms.ts';

/**
 * Standard textbook names for the participants of drawings Babel already has.
 * Read only for a claim nothing else recognised, so a word here can give a
 * neutral claim its picture but never changes a claim that has one. Approved by
 * Francis on 26 Dec 2026: "And teach Babel standard wording."
 */
const SCOPE_TAKERS = new Set(['operator', 'negation', 'negator', 'quantifier', 'scope taker', 'adverb']);
const RELATIVE_HEADS = new Set(['head', 'head noun', 'nominal head', 'relative head', 'modified', 'modified nominal']);
const RELATIVE_CLAUSES = new Set(['clause', 'relative clause', 'predicate', 'predicate clause']);
const ROLE_GIVERS = new Set(['assigner', 'theta assigner', 'role assigner']);
const ROLE_TAKERS = new Set(['recipient', 'argument', 'role recipient']);
const ROLE_PATH = new Set(['mediating projection', 'theta position']);
const MODIFIERS = new Set(['modifier', 'adjunct', 'degree modifier']);
const MODIFIED = new Set(['modified', 'modified nominal', 'modified phrase', 'adjective', 'predicate']);
const DOUBLING = new Set(['clitic', 'pronoun', 'clitic head']);
const DOUBLED = new Set(['double', 'associate', 'doubled argument', 'doubled nominal', 'doubled goal', 'doubled object', 'doubled phrase']);
const AGREEING = new Set(['controller', 'noun', 'name', 'object', 'antecedent', 'nominal head', 'valuer']);
const AGREED = new Set(['possessive', 'article', 'target', 'relative head', 'relative pronoun', 'demonstrative', 'definite head', 'quantifier', 'numeral', 'number head', 'copula', 'agreement head', 'agreeing head', 'participial head', 'adjective']);
const AGREEMENT_VALUES = new Set(['phi', 'features', 'feature', 'shared features', 'matching features', 'person', 'number', 'gender', 'case', 'noun class', 'definiteness', 'animacy']);
const TYPING_HEADS = new Set(['typing head', 'typer', 'force head']);
const TYPED_CLAUSES = new Set(['clause', 'proposition']);
const CLAUSE_TYPES = new Set(['type', 'force', 'clause type', 'feature']);
const CASE_GIVERS = new Set(['governor', 'case governor', 'preposition']);
const CASE_TAKERS = new Set(['complement', 'governed', 'governee']);
const CHECKING_HEADS = new Set(['head', 'requiring head']);
const CHECKED_SPECIFIERS = new Set(['specifier', 'expletive', 'satisfier']);
const CHANGED = new Set(['target', 'dative clitic', 'realized']);
const NEIGHBOURS = new Set(['trigger', 'context', 'conditioner']);
const SPELLED_HEADS = new Set(['exponents', 'realized heads', 'heads', 'realized head', 'realized', 'supported head', 'stranded tense']);
const SPELLINGS = new Set(['form', 'exponent', 'text', 'word', 'surface', 'surface form', 'surface word', 'realized form', 'verbal complex']);
const SPELLED_FEATURES = new Set(['tense', 'features', 'inflection', 'infl', 'agreement', 'phi']);

export function recoverStandardWording(evidence: Tier2FacetEvidence): EvidenceScope[] {
  const anchors = evidence.authoredCurrentAnchors ?? [], values = evidence.authoredValues ?? [];
  if (evidence.authoredPriorAnchors?.length || !establishesAssignment(evidence) || !anchors.every(entry => entry.items.length)
    || titleWithholds(evidence.relationName) || claimDeniesOrWithholds(evidence.relationName, Object.fromEntries(values.map(entry => [entry.key, entry.items])))
    || !uniqueCurrentOwners(evidence, anchors.flatMap(entry => entry.items))) return [];
  const nodes = new Map<string, SyntaxNode>();
  const visit = (node: SyntaxNode) => { nodes.set(node.id, node); node.children?.forEach(visit); };
  evidence.currentForest.forEach(visit);
  const head = (id: string) => readCategoryLabel(nodes.get(id)?.label)?.head ?? '';
  const contains = (node: SyntaxNode | undefined, id: string): boolean => Boolean(node
    && (node.id === id || node.children?.some(child => contains(child, id))));
  const parentOf = (id: string) => [...nodes.values()].find(node => node.children?.some(child => child.id === id));
  /** A head governs a nominal its sister is or holds. */
  const governs = (id: string, target: string) => ['D', 'N', 'K'].includes(head(target))
    && Boolean(parentOf(id)?.children?.some(child => child.id !== id && contains(child, target)));
  const names = (pattern: RegExp) => pattern.test(evidence.relationName ?? '');
  const only = (roles: ReadonlySet<string>) => {
    const found = anchors.filter(entry => roles.has(normalizeTier2Synonym(entry.key)));
    return found.length === 1 ? found[0] : undefined;
  };
  const one = (roles: ReadonlySet<string>) => { const entry = only(roles); return entry?.items.length === 1 ? entry : undefined; };
  const literal = (concept: string) => values.filter(entry => entry.concepts.includes(concept) && entry.items.every(item => item.trim()));
  const pair = (source: Tier2AuthoredEvidenceEntry | undefined, target: Tier2AuthoredEvidenceEntry | undefined, path: ReadonlySet<string> = new Set()) =>
    source && target && source !== target && anchors.every(entry => entry === source || entry === target
      || path.has(normalizeTier2Synonym(entry.key))) ? { source, target } : undefined;

  // An open title with an assigner and a recipient can be about anything; this one names theta.
  const theta = pair(one(ROLE_GIVERS), one(ROLE_TAKERS), ROLE_PATH), roles = literal('role.label');
  if (theta && names(/theta|thematic|\u03b8/iu) && roles.length === 1 && roles[0].items.length === 1 && namedThematicRole(roles[0].items[0]))
    return [scopeEvidence(evidence, 'theta-grid',
      [{ entry: theta.source, concept: 'predicate' }, { entry: theta.target, concept: 'theta.arguments' }],
      [{ entry: roles[0], concept: 'role.label' }])];

  const governed = pair(one(CASE_GIVERS), one(CASE_TAKERS)), cases = literal('case.literal');
  if (governed && names(/\bcase\b/iu) && cases.length === 1 && cases[0].items.length === 1 && governs(governed.source.items[0], governed.target.items[0]))
    return [scopeEvidence(evidence, 'feature.dependency',
      [{ entry: governed.source, concept: 'feature.source' }, { entry: governed.target, concept: 'feature.target' }],
      [{ entry: cases[0], concept: 'case.literal' }])];

  // The EPP is met by whatever fills the specifier; specifier-head agreement states its phi beside a Case.
  const checking = pair(one(CHECKING_HEADS), one(CHECKED_SPECIFIERS));
  const checked = [...literal('feature.rows'), ...literal('feature.label')].filter((entry, index, all) => all.indexOf(entry) === index);
  const met = checked.length === 1 && (cases.length ? normalizeTier2Synonym(checked[0].key) === 'phi'
    : checked[0].items.length === 1 && /^\W*EPP\W*$/u.test(checked[0].items[0]));
  if (checking && met && readCategoryLabel(nodes.get(checking.source.items[0])?.label)?.kind === 'head')
    return [scopeEvidence(evidence, 'feature.dependency',
      [{ entry: checking.source, concept: 'feature.source' }, { entry: checking.target, concept: 'feature.target' }],
      [{ entry: checked[0], concept: 'feature.rows' }, ...cases.map(entry => ({ entry, concept: 'case.literal' }))])];

  // A relative operator identifies its clause with the nominal outside it.
  const nominal = one(RELATIVE_HEADS), operator = one(new Set(['operator', 'relative operator'])), clause = one(RELATIVE_CLAUSES);
  if (nominal && operator && anchors.length === (clause ? 3 : 2) && ['N', 'D'].includes(head(nominal.items[0]))) {
    const sister = parentOf(nominal.items[0])?.children?.some(node => head(node.id) === 'C' && contains(node, operator.items[0])
      && (!clause || node.id === clause.items[0]));
    if (sister) return [scopeEvidence(evidence, 'predication.dependency',
      [{ entry: operator, concept: 'predicate' }, { entry: nominal, concept: 'predicand' }])];
  }

  const taker = one(SCOPE_TAKERS), region = one(new Set(['scope', 'scope domain']));
  if (taker && region && anchors.length === 2 && nodes.get(region.items[0])?.children?.length)
    return [scopeEvidence(evidence, 'scope.region', [{ entry: region, concept: 'scope.region' }])];

  // A modifier adjoined to what it modifies.
  const adjoined = pair(one(MODIFIED), one(MODIFIERS));
  if (adjoined && parentOf(adjoined.source.items[0]) === parentOf(adjoined.target.items[0])) return [scopeEvidence(evidence, 'pair-merge',
    [{ entry: adjoined.source, concept: 'host' }, { entry: adjoined.target, concept: 'pair.member' }])];

  // Concord and clitic doubling: two places carry the same features.
  const shared = values.filter(entry => AGREEMENT_VALUES.has(normalizeTier2Synonym(entry.key)) && entry.items.every(item => item.trim()));
  const doubled = pair(one(DOUBLED), one(DOUBLING), new Set(['referential dp', 'case licensor', 'object marker']));
  const agreeing = names(/concord|agree/iu) ? pair(one(AGREEING), one(AGREED), new Set(['mediator'])) : undefined;
  const bearers = doubled ?? (agreeing && ['D', 'N', 'K'].includes(head(agreeing.source.items[0])) ? agreeing : undefined);
  if (bearers && shared.length) return [scopeEvidence(evidence, 'feature-sharing',
    [{ entry: bearers.source, concept: 'feature.bearers' }, { entry: bearers.target, concept: 'feature.bearers' }],
    shared.map(entry => ({ entry, concept: 'feature.rows' })))];

  const typing = pair(one(TYPING_HEADS), one(TYPED_CLAUSES));
  const types = values.filter(entry => CLAUSE_TYPES.has(normalizeTier2Synonym(entry.key)) && entry.items.every(item => item.trim()));
  if (typing && types.length) return [scopeEvidence(evidence, 'plaque.structured',
    [{ entry: typing.source, concept: 'plaque.anchor' }], types.map(entry => ({ entry, concept: 'plaque.rows' })))];

  // One word spelled as another beside its neighbour (spurious se): the plate states both forms at the word.
  const changed = names(/mutation|lenition|eclipsis/iu) ? undefined : pair(one(CHANGED), one(NEIGHBOURS)), word = changed && nodes.get(changed.source.items[0])?.word?.trim().toLowerCase();
  const forms = values.map(entry => entry.items.length === 1 ? entry.items[0].trim().toLowerCase() : '');
  if (changed && word && forms.length === 2 && forms.every(Boolean) && forms[0] !== forms[1] && forms.includes(word))
    return [scopeEvidence(evidence, 'pf.structured', [{ entry: changed.source, concept: 'rewrite.output' }],
      values.map(entry => ({ entry, concept: 'pf.rows' })))];

  const spelled = only(SPELLED_HEADS);
  const spellings = values.filter(entry => SPELLINGS.has(normalizeTier2Synonym(entry.key)) && entry.items.length === 1 && entry.items[0].trim());
  // The plate shows the features a head spells out beside their form.
  if (spelled && spellings.length === 1 && anchors.every(entry => entry === spelled || NEIGHBOURS.has(normalizeTier2Synonym(entry.key)))) return [scopeEvidence(evidence, 'pf.structured',
    [{ entry: spelled, concept: 'rewrite.output' }], values.filter(entry => entry === spellings[0] || spelled.items.length === 1
      || SPELLED_FEATURES.has(normalizeTier2Synonym(entry.key))).map(entry => ({ entry, concept: 'pf.rows' })))];
  return [];
}
