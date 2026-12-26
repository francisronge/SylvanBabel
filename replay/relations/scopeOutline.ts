import type { HierarchyPointNode } from 'd3';
import type { SyntaxNode } from '../../types.ts';
import { getNodeId } from '../displayIdentity.ts';
import type { Rect } from './overlayGeometry.ts';
import type { RelationPlanItem } from './renderPlan.ts';

const MARGIN = { x: 34, top: 34, bottom: 40 }, NESTED = 24, GAP = 16, LEAST = 12;

/** The box around a scope, as syntax papers draw it: one plain rectangle.
 * `nested` counts the scopes boxed inside this one, each of which it clears. A
 * word standing close beside or above the scope narrows the margin on its side; the
 * layout keeps an operator clear of its own scope (scopeRoom.ts). */
export function scopeOutline(domain: readonly Rect[], others: readonly Rect[], nested = 0): Rect {
  const left = Math.min(...domain.map(rect => rect.x)), right = Math.max(...domain.map(rect => rect.x + rect.width));
  const words = Math.min(...domain.map(rect => rect.y));
  const above = others.filter(rect => rect.y + rect.height / 2 < words && rect.x < right + MARGIN.x && rect.x + rect.width > left - MARGIN.x);
  const top = words - Math.max(LEAST, Math.min(MARGIN.top, ...above.map(rect => words - rect.y - rect.height - LEAST)));
  const bottom = Math.max(...domain.map(rect => rect.y + rect.height)) + MARGIN.bottom + nested * NESTED;
  const rows = others.filter(rect => rect.y < bottom + GAP && rect.y + rect.height > top);
  const margin = (rooms: number[]) => Math.max(LEAST, Math.min(MARGIN.x + nested * NESTED, ...rooms.filter(room => room >= 0).map(room => room - GAP)));
  const before = margin(rows.map(rect => left - rect.x - rect.width)), after = margin(rows.map(rect => rect.x - right));
  return { x: left - before, y: top, width: right - left + before + after, height: bottom - top };
}

type ScopeNode = HierarchyPointNode<SyntaxNode>;

/** The scopes `items` box, by the root each stands on. */
export const boxedScopes = (items: readonly RelationPlanItem[]) => items.flatMap(item =>
  item.kind === 'domain-mark' && item.domainStyle === 'scope' && item.rootNodeId ? [item.rootNodeId] : []);

/** How many of the shown scopes are boxed inside this one. */
export const nestedScopes = (scope: ScopeNode | null | undefined, shown: readonly string[]) => {
  const within = new Set(scope?.descendants().slice(1).map(getNodeId));
  return new Set(shown.filter(id => within.has(id))).size;
};

/** The box a scope paints over one scene (phraseDrawing.ts measures the same labels
 * from painted ink). The camera fits it and plaques keep off its lines. `labels` are
 * the scene's treeLabelBoxes. */
export function sceneScopeBox(scopeId: string, byId: ReadonlyMap<string, ScopeNode>,
  labels: readonly (Rect & { connectorAttachment?: string })[], shown: readonly string[]): Rect | null {
  const scope = byId.get(scopeId);
  if (!scope) return null;
  const members = new Set(scope.descendants().flatMap(node => [`${getNodeId(node)}:category`, `${getNodeId(node)}:terminal`]));
  const inside = labels.filter(box => members.has(box.connectorAttachment ?? ''));
  return inside.length ? scopeOutline(inside, labels.filter(box => !members.has(box.connectorAttachment ?? '')), nestedScopes(scope, shown)) : null;
}
