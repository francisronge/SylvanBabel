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
const RELATIVE_CLAUSES = new Set(['clause', 'relative clause', 'predicate']);
const ROLE_GIVERS = new Set(['assigner', 'theta assigner', 'role assigner']);
const ROLE_TAKERS = new Set(['recipient', 'argument', 'role recipient']);
const CASE_GIVERS = new Set(['governor', 'case governor', 'preposition']);
const CASE_TAKERS = new Set(['complement', 'governed', 'governee']);
const CHECKING_HEADS = new Set(['head', 'requiring head']);
const CHECKED_SPECIFIERS = new Set(['specifier', 'expletive', 'satisfier']);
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
  const pair = (source: Tier2AuthoredEvidenceEntry | undefined, target: Tier2AuthoredEvidenceEntry | undefined) =>
    source && target && source !== target && anchors.length === 2 ? { source, target } : undefined;

  // An open title with an assigner and a recipient can be about anything; this one names theta.
  const theta = pair(one(ROLE_GIVERS), one(ROLE_TAKERS)), roles = literal('role.label');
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

  const spelled = only(SPELLED_HEADS);
  const spellings = values.filter(entry => SPELLINGS.has(normalizeTier2Synonym(entry.key)) && entry.items.length === 1 && entry.items[0].trim());
  // The plate shows the features a head spells out beside their form.
  if (spelled && anchors.length === 1 && spellings.length === 1) return [scopeEvidence(evidence, 'pf.structured',
    [{ entry: spelled, concept: 'rewrite.output' }], values.filter(entry => entry === spellings[0] || spelled.items.length === 1
      || SPELLED_FEATURES.has(normalizeTier2Synonym(entry.key))).map(entry => ({ entry, concept: 'pf.rows' })))];
  return [];
}
