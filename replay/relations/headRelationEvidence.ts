import type { SyntaxNode } from '../../types.ts';
import { readCategoryLabel } from '../categoryLabel.ts';
import { scopeEvidence, uniqueCurrentOwners, type EvidenceScope } from './evidenceScopes.ts';
import { establishesAssignment } from './outcomeResolver.ts';
import type { Tier2AuthoredEvidenceEntry, Tier2FacetEvidence } from './tier2FacetTypes.ts';
import { claimDeniesOrWithholds, normalizeTier2Synonym, titleWithholds } from './tier2Synonyms.ts';
import { headWordNodeId } from './verbalInflectionEvidence.ts';

/**
 * Four relations syntax papers draw and Babel did not: a head and what it
 * selects, a governor and what it governs, a form and what conditions it, and
 * the words that join into one. Read only for a claim nothing else recognised.
 * Approved by Francis on 26 Dec 2026: "More drawings do not hurt".
 */
const SELECTORS = new Set(['selector', 'selecting head', 'selecting predicate', 'linker', 'classifier']);
const SELECTED = new Set(['selected', 'selected head', 'selected complement', 'selected clause', 'complement', 'nominal complement',
  'clause', 'content', 'event complement', 'directional complement', 'clausal complement']);
const REQUIRING_HEADS = new Set(['head', 'requiring head', 'attractor', 'attracting head', 'finite head']);
const SATISFIERS = new Set(['specifier', 'expletive', 'satisfier', 'goal', 'subject']);
const GOVERNORS = new Set(['governor', 'lexical governor', 'local governor', 'governing head']);
const GOVERNED = new Set(['governed', 'governee', 'trace', 'governed trace', 'participle']);
const ANTECEDENTS = new Set(['antecedent', 'binder', 'raised lexical head']);
const CONDITIONERS = new Set(['trigger', 'conditioner', 'conditioning context', 'context']);
const CONDITIONED = new Set(['target', 'conditioned', 'conditioned form', 'realized', 'mutated', 'dative clitic']);
const HOSTS = new Set(['host', 'finite host', 'nominal host', 'prosodic host', 'stem', 'root']);
const DEPENDENTS = new Set(['clitic', 'clitics', 'enclitic', 'enclitics', 'proclitic', 'affix', 'affixes', 'suffix', 'suffixes', 'prefix',
  'affixal heads', 'dependent', 'inflection']);
const SILENT_BETWEEN = new Set(['intervening null heads', 'intervening silent heads', 'inflected head', 'domain', 'clause', 'projection']);

export function recoverHeadRelations(evidence: Tier2FacetEvidence): EvidenceScope[] {
  const anchors = evidence.authoredCurrentAnchors ?? [], values = evidence.authoredValues ?? [];
  if (!establishesAssignment(evidence) || !anchors.every(entry => entry.items.length)
    || titleWithholds(evidence.relationName)
    || claimDeniesOrWithholds(evidence.relationName, Object.fromEntries(values.map(entry => [entry.key, entry.items])))) return [];
  const nodes = new Map<string, SyntaxNode>();
  const visit = (node: SyntaxNode) => { nodes.set(node.id, node); node.children?.forEach(visit); };
  evidence.currentForest.forEach(visit);
  const shape = (id: string) => readCategoryLabel(nodes.get(id)?.label);
  const contains = (node: SyntaxNode, id: string): boolean => node.id === id || Boolean(node.children?.some(child => contains(child, id)));
  const sisters = (id: string) => [...nodes.values()].find(node => node.children?.some(child => child.id === id))
    ?.children?.filter(child => child.id !== id) ?? [];
  const named = (roles: ReadonlySet<string>) => anchors.filter(entry => roles.has(normalizeTier2Synonym(entry.key)));
  const one = (roles: ReadonlySet<string>) => { const found = named(roles); return found.length === 1 && found[0].items.length === 1 ? found[0] : undefined; };
  const titled = (pattern: RegExp) => pattern.test(evidence.relationName ?? '');
  /** The pair, when the claim names nothing beside it but `context`. */
  const pair = (source?: Tier2AuthoredEvidenceEntry, target?: Tier2AuthoredEvidenceEntry, context: ReadonlySet<string> = new Set()) =>
    source && target && source !== target && uniqueCurrentOwners(evidence, [source.items[0], target.items[0]])
    && anchors.every(entry => entry === source || entry === target || context.has(normalizeTier2Synonym(entry.key))) ? { source, target } : undefined;

  // Only a conditioned form has an earlier shape to name.
  const conditioning = pair(one(CONDITIONED), one(CONDITIONERS), SILENT_BETWEEN);
  if (conditioning && (normalizeTier2Synonym(conditioning.target.key) !== 'context' || titled(/liaison|sandhi|allomorph|mutation/iu)))
    return [scopeEvidence(evidence, 'conditioned-form',
      [{ entry: conditioning.source, concept: 'conditioned.form' }, { entry: conditioning.target, concept: 'conditioned.context' }])];
  if (evidence.authoredPriorAnchors?.length) return [];

  // The feature a head carries for its sister, struck once the two merge.
  const selection = pair(one(SELECTORS) ?? (titled(/select/iu) ? one(REQUIRING_HEADS) : undefined), one(SELECTED));
  if (selection) {
    const [head, selected] = [selection.source.items[0], selection.target.items[0]], category = shape(selected)?.head;
    if (category && shape(head)?.kind === 'head' && sisters(head).some(sister => sister.id === selected
      || contains(sister, selected) && shape(sister.id)?.head === category)) return [scopeEvidence(evidence, 'selection',
      [{ entry: selection.source, concept: 'selection.head' }, { entry: selection.target, concept: 'selection.selected' }], [],
      { 'selection.feature': [category] })];
  }
  // The same notation states the EPP: a head's demand for a specifier, struck by whatever fills it.
  const epp = values.length ? values.every(entry => entry.items.every(item => /^\W*EPP\W*$/u.test(item))) : titled(/\bEPP\b/u);
  const edge = epp ? pair(one(REQUIRING_HEADS), one(SATISFIERS), SILENT_BETWEEN) : undefined;
  if (edge && shape(edge.source.items[0])?.kind === 'head') return [scopeEvidence(evidence, 'selection',
    [{ entry: edge.source, concept: 'selection.head' }, { entry: edge.target, concept: 'selection.selected' }], [],
    { 'selection.feature': ['EPP'] })];

  const governor = one(GOVERNORS), governed = one(GOVERNED);
  const government = governor ? pair(governor, governed, ANTECEDENTS)
    : titled(/govern|\bECP\b/iu) ? pair(one(ANTECEDENTS), governed) : undefined;
  if (government) return [scopeEvidence(evidence, 'government',
    [{ entry: government.source, concept: 'government.source' }, { entry: government.target, concept: 'government.target' }])];

  const host = one(HOSTS), dependents = named(DEPENDENTS);
  if (host && dependents.length === 1 && anchors.every(entry => entry === host || entry === dependents[0]
    || SILENT_BETWEEN.has(normalizeTier2Synonym(entry.key)))) {
    const parts = [host.items[0], ...dependents[0].items], words = parts.map(id => headWordNodeId(id, nodes));
    if (uniqueCurrentOwners(evidence, parts) && new Set(words).size === parts.length
      && words.every(id => { const node = nodes.get(id); return node?.word?.trim() && !node.silent && !node.children?.length; }))
      return [scopeEvidence(evidence, 'word-building',
        [{ entry: host, concept: 'word.host' }, { entry: dependents[0], concept: 'word.dependents' }])];
  }
  return [];
}
