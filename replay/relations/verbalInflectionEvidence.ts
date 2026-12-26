import type { SyntaxNode } from '../../types.ts';
import { readCategoryLabel } from '../categoryLabel.ts';
import { scopeEvidence, uniqueCurrentOwners, type EvidenceScope } from './evidenceScopes.ts';
import { establishesAssignment } from './outcomeResolver.ts';
import type { Tier2AuthoredEvidenceEntry, Tier2FacetEvidence } from './tier2FacetTypes.ts';
import { claimDeniesOrWithholds, normalizeTier2Synonym, titleWithholds } from './tier2Synonyms.ts';

/** The heads of the verbal domain: the verb, the finite and auxiliary heads
 * above it, and the functional heads between them. One of these giving another
 * its form is verbal inflection (Bjorkman 2011, Adger 2003); a nominal,
 * adpositional or clause head in either place is another dependency. */
const VERBAL_HEADS = new Set(['V', 'v', 'Voice', 'Appl', 'Cause', 'Asp', 'Perf', 'Prog', 'Pass', 'Aux', 'Mod', 'M',
  'Cop', 'Prt', 'Part', 'T', 'I', 'Infl', 'Fin', 'AgrO', 'AgrS', 'Mood', 'Neg']);

const GIVES_FORM = new Set(['valuer', 'licensor', 'licenser', 'licensing head', 'checker', 'auxiliary', 'finite auxiliary',
  'tense', 'tense head', 'inflection', 'inflectional head', 'affix', 'selector', 'probe', 'feature source', 'governor']);
const TAKES_FORM = new Set(['valued', 'valued head', 'recipient', 'licensee', 'licensed head', 'participle', 'verb', 'lexical verb',
  'inflected verb', 'inflected head', 'verbal head', 'verbal host', 'verbal complex', 'host', 'target', 'goal', 'selected',
  'selected head', 'feature target', 'governed']);

/** Values naming the form given; the rest of the inflection may accompany one. */
const FORM_VALUES = new Set(['form', 'verbal form', 'verb form', 'licensed form', 'inflection', 'inflectional form', 'verbal inflection',
  'infl', 'participle form', 'participial form']);
/** Agree and licensing also state the form as the feature valued. An auxiliary's
 * tense is its own, and a selector's features are its complement's category. */
const STATES_FORM_ONLY = new Set(['selector', 'auxiliary', 'finite auxiliary']);
const VALUED_FORMS = new Set([...FORM_VALUES, 'tense', 'tense value', 'feature', 'features', 'value',
  'exponent', 'realization', 'affix']);
const ACCOMPANYING_VALUES = new Set(['aspect', 'mood', 'finiteness', 'person', 'number', 'agreement', 'phi', 'φ']);

const only = (entries: readonly Tier2AuthoredEvidenceEntry[], names: ReadonlySet<string>) => {
  const named = entries.filter(entry => names.has(normalizeTier2Synonym(entry.key)));
  return named.length === 1 && named[0].items.length === 1 ? named[0] : undefined;
};

/** One verbal head gives another its form: a perfect auxiliary its participle,
 * T the verb's tense. Both participants must be single heads of the verbal
 * domain, and the form must be stated or be the participle the role names. */
export function recoverVerbalInflection(evidence: Tier2FacetEvidence): EvidenceScope[] {
  const anchors = evidence.authoredCurrentAnchors ?? [], values = evidence.authoredValues ?? [];
  if (anchors.length !== 2 || evidence.authoredPriorAnchors?.length || !establishesAssignment(evidence)
    || titleWithholds(evidence.relationName) || claimDeniesOrWithholds(evidence.relationName, Object.fromEntries(values.map(entry => [entry.key, entry.items])))) return [];
  // An Agree claim can name the head whose form is valued as its probe.
  const probeIsValued = anchors.some(entry => normalizeTier2Synonym(entry.key) === 'valuer');
  const source = only(anchors.filter(entry => !probeIsValued || normalizeTier2Synonym(entry.key) !== 'probe'), GIVES_FORM);
  const target = only(anchors.filter(entry => entry !== source), probeIsValued ? new Set([...TAKES_FORM, 'probe']) : TAKES_FORM);
  if (!source || !target || !uniqueCurrentOwners(evidence, [source.items[0], target.items[0]])) return [];

  const nodes = new Map<string, SyntaxNode>();
  const visit = (node: SyntaxNode) => {
    nodes.set(node.id, node);
    node.children?.forEach(visit);
  };
  evidence.currentForest.forEach(visit);
  if (![source, target].every(entry => {
    const shape = readCategoryLabel(nodes.get(entry.items[0])?.label);
    return shape?.kind === 'head' && !shape.compound && VERBAL_HEADS.has(shape.head.replace(/\*$/u, ''));
  })) return [];

  const named = (names: ReadonlySet<string>) => values.filter(entry => names.has(normalizeTier2Synonym(entry.key))
    && entry.items.length > 0 && entry.items.every(item => item.trim()));
  const forms = named(STATES_FORM_ONLY.has(normalizeTier2Synonym(source.key)) ? FORM_VALUES : VALUED_FORMS);
  // Selection states its complement's category; only a stated form makes it inflection.
  if (!forms.length && (values.length > 0 || normalizeTier2Synonym(target.key) !== 'participle')) return [];
  // "Participle selection" and a form that is no participle disagree.
  if (forms.length && /particip/iu.test(evidence.relationName ?? '') && /selection/iu.test(evidence.relationName ?? '')
    && !forms.some(entry => entry.items.some(item => /particip/iu.test(item)))) return [];
  return [scopeEvidence(evidence, 'verbal-inflection',
    [{ entry: source, concept: 'inflection.source' }, { entry: target, concept: 'inflection.target' }],
    [...forms, ...(STATES_FORM_ONLY.has(normalizeTier2Synonym(source.key)) ? [] : named(ACCOMPANYING_VALUES))].map(entry => ({ entry, concept: 'inflection.form' })))];
}

/** The pronounced words under a node, in order. */
export function pronouncedWordIds(nodeId: string, nodes: ReadonlyMap<string, SyntaxNode>): string[] {
  const pronounced = (node: SyntaxNode | undefined): string[] => !node || node.silent ? []
    : node.children?.length ? node.children.flatMap(pronounced) : node.word?.trim() ? [node.id] : [];
  return pronounced(nodes.get(nodeId));
}

/** Where a head's word stands. A silent v that its verb has joined is spelled
 * by that verb, so its inflection is drawn at the complex's one word. */
export function headWordNodeId(nodeId: string, nodes: ReadonlyMap<string, SyntaxNode>): string {
  let current = nodes.get(nodeId);
  while (current) {
    const words = pronouncedWordIds(current.id, nodes);
    if (words.length) return words.length === 1 ? words[0] : nodeId;
    const id: string = current.id;
    current = [...nodes.values()].find(node => node.children?.some(child => child.id === id));
    if (current && readCategoryLabel(current.label)?.kind !== 'head') return nodeId;
  }
  return nodeId;
}
