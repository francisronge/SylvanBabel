import * as d3 from 'd3';
import type { SyntaxNode } from '../types.ts';
import type { CategoryTextMeasure } from './categoryTextLayout.ts';
import { applyVizIds, getNodeId, isPaintedSyntax } from './displayIdentity.ts';
import type { RelationRenderPlan } from './relations/renderPlan.ts';
import type { PreparedTreeLabelRuns, TreeLabelMeasure } from './treeLabelRuns.ts';
import { layoutSyntaxTree, type TreeCoordinateReservation } from './treeLayout.ts';
import { paintedTextBoxes } from './treeTextCollision.ts';
import type { PlaybackStep } from './types.ts';

/** From a word outside a boxed scope to the nearest word inside it: the box's margin and the gap beyond it. */
const SCOPE_ROOM = 56;
/** Closer than this, not even a box with its least margin fits between them (relations/scopeOutline.ts). */
const LEAST_ROOM = 28;

type Node = d3.HierarchyPointNode<SyntaxNode>;
type Painted = (step: PlaybackStep) => readonly [TreeCoordinateReservation | undefined, [number, number]] | undefined;
/** A phrase standing over a boxed scope, everything on its far side, and how far they move outward. */
type Cut = { scope: string; phrase: string; ids: Set<string>; by: number };
type Frame = { root: d3.HierarchyNode<SyntaxNode>; byId: Map<string, d3.HierarchyNode<SyntaxNode>> };

const boxedScopes = (plan: RelationRenderPlan | null | undefined) => new Set(plan?.frames.flatMap(frame => frame.items.flatMap(item =>
  item.kind === 'domain-mark' && item.domainStyle === 'scope' && item.rootNodeId ? [item.rootNodeId] : [])));

const frameOf = (canvas: SyntaxNode): Frame => {
  const root = d3.hierarchy(canvas); applyVizIds(root);
  return { root, byId: new Map(root.descendants().map(node => [getNodeId(node), node])) };
};

/** The daughters of the lowest node over both, `phrase` side first; none when they stand in separate trees. */
const forkOf = <N extends d3.HierarchyNode<SyntaxNode>>(phrase: N | undefined, scope: N | undefined): [N, N] | undefined => {
  if (!phrase || !scope) return undefined;
  const over = scope.ancestors() as N[], path = phrase.ancestors() as N[];
  const at = path.findIndex(node => over.includes(node)), parent = path[at];
  return !parent || at < 1 || parent === scope || parent.data.replayOrigin?.kind === 'workspace' ? undefined
    : [path[at - 1], over[over.indexOf(parent) - 1]];
};

/** Every node on the phrase's side of the fork: its sisters outward, and theirs at each fork above. */
const beyond = <N extends d3.HierarchyNode<SyntaxNode>>([phrase, toward]: [N, N]): N[] => {
  const siblings = phrase.parent!.children as N[], left = siblings.indexOf(phrase) < siblings.indexOf(toward);
  const outward = (from: N, inclusive: boolean) => {
    const all = (from.parent?.children ?? []) as N[], at = all.indexOf(from);
    return left ? all.slice(0, at + (inclusive ? 1 : 0)) : all.slice(inclusive ? at : at + 1);
  };
  const result = outward(phrase, true);
  for (let node = phrase.parent! as N; node.parent && node.parent.data.replayOrigin?.kind !== 'workspace'; node = node.parent as N) result.push(...outward(node, false));
  return result.flatMap(node => node.descendants() as N[]);
};

/** How far each node of a canvas moves. A mother stays centred over her daughters. */
function shifts({ root, byId }: Frame, cuts: readonly Cut[]): Map<string, number> {
  const own = new Map<string, number>();
  for (const cut of cuts) {
    const scope = byId.get(cut.scope), fork = forkOf(byId.get(cut.phrase), scope);
    // Before the phrase joins the scope's tree, its pieces already stand where they will merge.
    const moved = fork ? beyond(fork).map(getNodeId)
      : [...cut.ids].filter(id => !byId.get(id)?.ancestors().includes(scope!));
    for (const id of moved) own.set(id, (own.get(id) ?? 0) + cut.by);
  }
  const result = new Map<string, number>();
  root.eachAfter(node => {
    const children = node.children?.map(child => result.get(getNodeId(child))!);
    result.set(getNodeId(node), children ? (children[0] + children.at(-1)!) / 2 : own.get(getNodeId(node)) ?? 0);
  });
  return result;
}

/** A scope is boxed as one rectangle, so no word outside it may stand over its
 * words, least of all its own operator. Such a phrase moves outward with all
 * that lies beyond it, equally in every frame, so the room adds no motion. */
export function scopeCuts(steps: readonly PlaybackStep[], painted: Painted, plan: RelationRenderPlan | null | undefined,
  labels: PreparedTreeLabelRuns | undefined, measure: TreeLabelMeasure | undefined, measureCategoryText?: CategoryTextMeasure): Cut[] {
  const scopes = boxedScopes(plan);
  if (!scopes.size || !labels || !measure) return [];
  const frames = steps.flatMap(step => {
    const [coordinates, size] = step.replayCanvasData && painted(step) || [];
    if (!coordinates || !size) return [];
    const root = d3.hierarchy(step.replayCanvasData!); applyVizIds(root);
    const visible = new Set<string>(step.replayVisibleNodeIds ?? root.descendants().map(getNodeId));
    const runs = labels.get(step.replayCanvasData!);
    const nodes = layoutSyntaxTree(root, size, 'ltr', coordinates, visible).descendants();
    const byId = new Map(nodes.map(node => [getNodeId(node), node]));
    if (!runs || ![...scopes].some(scope => byId.has(scope))) return [];
    const boxes = d3.group(paintedTextBoxes(nodes.filter(node => visible.has(getNodeId(node)) && isPaintedSyntax(node)), runs, measure, measureCategoryText), box => box.node);
    return [{ frame: { root, byId }, byId, boxes }];
  });
  const cuts: Cut[] = [];
  // Each round clears the phrase nearest its scope; those beyond it move along.
  for (let round = 0; round < 16; round++) {
    let nearest: { depth: number; short: number; scope: string; fork: [Node, Node]; left: boolean } | undefined;
    for (const { frame, byId, boxes } of frames) {
      const moved = shifts(frame, cuts);
      const text = (node: Node) => (boxes.get(node) ?? []).map(box => ({ ...box, x: box.x + moved.get(getNodeId(node))! }));
      for (const id of scopes) {
        const scope = byId.get(id), words = scope?.descendants().flatMap(text) ?? [];
        if (!scope || !words.length) continue;
        const top = Math.min(...words.map(box => box.y));
        const from = Math.min(...words.map(box => box.x)), to = Math.max(...words.map(box => box.x + box.width));
        for (const node of boxes.keys()) {
          const over = text(node).filter(box => box.y + box.height > top);
          const fork = over.length ? forkOf(node, scope) : undefined;
          if (!fork) continue;
          const siblings = fork[0].parent!.children!, left = siblings.indexOf(fork[0]) < siblings.indexOf(fork[1]);
          const room = left ? from - Math.max(...over.map(box => box.x + box.width)) : Math.min(...over.map(box => box.x)) - to;
          const depth = fork[0].depth, short = SCOPE_ROOM - room;
          if (room < LEAST_ROOM - 1e-6 && (!nearest || depth > nearest.depth || (depth === nearest.depth && short > nearest.short)))
            nearest = { depth, short, scope: id, fork, left };
        }
      }
    }
    if (!nearest) break;
    const { scope, fork, short, left } = nearest, phrase = getNodeId(fork[0]);
    const ids = new Set(frames.flatMap(({ byId }) => {
      const at = byId.get(phrase), current = at && forkOf(at, byId.get(scope));
      return current ? beyond(current).map(getNodeId) : [];
    }));
    cuts.push({ scope, phrase, ids, by: left ? -short : short });
  }
  return cuts;
}

export function withScopeRoom(canvas: SyntaxNode, coordinates: TreeCoordinateReservation, cuts: readonly Cut[]): TreeCoordinateReservation {
  const moved = shifts(frameOf(canvas), cuts);
  return new Map([...coordinates].map(([id, point]) => [id, { x: point.x + (moved.get(id) ?? 0), y: point.y }]));
}
