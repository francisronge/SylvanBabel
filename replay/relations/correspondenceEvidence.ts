import { scopeEvidence, uniqueCurrentOwners } from './evidenceScopes.ts';
import { establishesAssignment } from './outcomeResolver.ts';
import type { Tier2FacetEvidence } from './tier2FacetTypes.ts';
import { normalizeTier2Synonym, relationLabelClauses } from './tier2Synonyms.ts';

const correspondenceClaim = /^(?:(?:vp|np|dp|pp|cp|tp|ip|phrasal|predicate|verbal|nominal|right node raising|pf|gapping) )*(?:ellipsis|deletion|correspondence)(?: (?:licensing|antecedence|identity|alignment|structural identity))?$/u;
const antecedentRole = /^(?:antecedent(?: (?:[a-z]+p|domain|phrase|constituent))?|(?:overt )?identity source)$/u;

/** A named silent domain earns the deletion depiction only through the normal
 * recipe's authored-silence check; the ellipsis assertion alone is insufficient. */
export function recoverNamedEllipsisSite(evidence: Tier2FacetEvidence) {
  const clauses = relationLabelClauses(evidence.relationName).filter(clause => /\bellipsis\b/u.test(clause));
  if (clauses.length !== 1 || !correspondenceClaim.test(clauses[0]) || !establishesAssignment(evidence)) return [];
  const anchors = evidence.authoredCurrentAnchors ?? [];
  const hasAntecedent = anchors.some(entry => antecedentRole.test(normalizeTier2Synonym(entry.key)) && entry.items.length === 1);
  const sites = anchors.filter(entry => normalizeTier2Synonym(entry.key) === 'silent domain'
    || hasAntecedent && normalizeTier2Synonym(entry.key) === 'target');
  if (sites.length !== 1 || sites[0].items.length !== 1 || !uniqueCurrentOwners(evidence, sites[0].items)) return [];
  return [scopeEvidence(evidence, 'ellipsis.site', [{ entry: sites[0], concept: 'ellipsis.site' }])];
}
