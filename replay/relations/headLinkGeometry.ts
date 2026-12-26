import type { Point, Rect } from './overlayGeometry.ts';
import { cubicIntersectsRect, type Cubic } from './curveClearance.ts';
import { sampleCubic } from './markGeometry.ts';
import type { RelationPlanItem, UndirectedLinkPlanItem, UndirectedLinkStyle } from './renderPlan.ts';
import { verbalInflectionCurve, type InflectedHead, type InflectionCurve } from './verbalInflectionGeometry.ts';

/** The links drawn from one head's word to another's, routed clear of the tree's words. */
export const HEAD_LINKS = ['verbal-inflection', 'mutation', 'word-building'] as const satisfies readonly UndirectedLinkStyle[];
export type HeadLinkStyle = typeof HEAD_LINKS[number];
export const isHeadLinkStyle = (style: string): style is HeadLinkStyle => (HEAD_LINKS as readonly string[]).includes(style);
export const isHeadLink = (item: RelationPlanItem): item is UndirectedLinkPlanItem & { linkStyle: HeadLinkStyle } =>
  item.kind === 'undirected-link' && isHeadLinkStyle(item.linkStyle);

/** The heads each mark of the item joins, with the node whose word stands for each. A word bracket holds every part. */
export function headLinkGroups(item: UndirectedLinkPlanItem): Array<Array<{ nodeId: string; wordAt: string }>> {
  const ends = item.pairs.map(({ fromNodeId, toNodeId, positionNodeIds }) => [fromNodeId, toNodeId]
    .map((nodeId, index) => ({ nodeId, wordAt: positionNodeIds?.[index] ?? nodeId })));
  return item.linkStyle !== 'word-building' ? ends
    : ends.length ? [[ends.find(([host]) => host.wordAt !== host.nodeId)?.[0] ?? ends[0][0], ...ends.map(([, part]) => part)]] : [];
}

/** The space between a label and the bare notation beside it. */
export const BARE_MARK_GAP = 14;
/** Half of the box `{L}` is written in. */
const MUTATION_FEATURE_HALF = 37;
const GAP = 14;
const centre = (rect: Rect) => rect.x + rect.width / 2;
const bottom = (rect: Rect) => rect.y + rect.height;
const at = ({ x, y }: Point) => `${x.toFixed(1)},${y.toFixed(1)}`;
const same = (a: Rect, b: Rect) => Math.abs(centre(a) - centre(b)) < 2 && Math.abs(bottom(a) - bottom(b)) < 12;

/** From the {L} that floats after the trigger's word to the left edge of the consonant it changes:
 * a dotted arrow, passing under any words between them (Laoide-Kemp 2024: slide 27). */
function mutationPath(trigger: Rect, target: Rect, labels: readonly Rect[]): InflectionCurve {
  const obstacles = labels.filter(label => !same(label, trigger) && !same(label, target));
  const source = { x: trigger.x + trigger.width + BARE_MARK_GAP + MUTATION_FEATURE_HALF, y: bottom(trigger) + GAP / 2 };
  const end = { x: target.x - GAP, y: target.y + target.height * 0.55 }, floor = Math.max(source.y, end.y);
  const curve = [0, 40, 80, 120, 180, 260, 360, 480].map((depth, order) => {
    const candidate: Cubic = { source, control1: { x: source.x, y: floor + depth },
      control2: { x: end.x - Math.max(60, Math.abs(end.x - source.x) * 0.45), y: end.y + depth }, target: end };
    return { candidate, order, crossed: obstacles.filter(label => cubicIntersectsRect(candidate, label, 8)).length };
  }).sort((a, b) => a.crossed - b.crossed || a.order - b.order)[0].candidate;
  return { d: `M ${at(curve.source)} C ${at(curve.control1)} ${at(curve.control2)} ${at(curve.target)}`,
    points: sampleCubic(curve.source, curve.control1, curve.control2, curve.target, 40) };
}

/** Words that join into one: a square bracket with a drop from each (Yuan 2018: (8)). Where another
 * word stands straight below one, its drop leaves from the word's side and runs down clear of both. */
function wordBracket(words: readonly Rect[], labels: readonly Rect[]): InflectionCurve {
  /** Below every word that stands between the outer drops. */
  const depthOver = (xs: readonly number[]) => Math.max(...[...words, ...labels.filter(label =>
    label.x < Math.max(...xs) + GAP && label.x + label.width > Math.min(...xs) - GAP)].map(bottom)) + 34;
  const depth = depthOver(words.map(centre));
  const drop = (word: Rect): Point[] => {
    const others = labels.filter(label => !same(label, word)), middle = word.y + word.height / 2;
    const route = (x: number): Point[] => Math.abs(x - centre(word)) < 1 ? [{ x, y: bottom(word) + GAP }]
      : [{ x: x < centre(word) ? word.x - GAP / 2 : word.x + word.width + GAP / 2, y: middle }, { x, y: middle }];
    const crossed = (points: Point[]) => others.filter(label => [...points, { x: points[points.length - 1].x, y: depth }].some((point, index, all) =>
      index > 0 && Math.min(point.x, all[index - 1].x) < label.x + label.width + 6 && Math.max(point.x, all[index - 1].x) > label.x - 6
      && Math.min(point.y, all[index - 1].y) < bottom(label) + 6 && Math.max(point.y, all[index - 1].y) > label.y - 6)).length;
    const below = others.filter(label => label.y > middle && label.y < depth);
    const beside = [word, ...below].flatMap(rect => [rect.x - GAP * 1.5, rect.x + rect.width + GAP * 1.5])
      .filter(x => x < word.x - GAP || x > word.x + word.width + GAP)
      .sort((left, right) => Math.abs(left - centre(word)) - Math.abs(right - centre(word)));
    return [centre(word), ...beside].map(route).map((points, order) => ({ points, order, crossed: crossed(points) }))
      .sort((left, right) => left.crossed - right.crossed || left.order - right.order)[0].points;
  };
  const drops = words.map(drop), xs = drops.map(points => points[points.length - 1].x);
  const left = Math.min(...xs), right = Math.max(...xs);
  const y = depthOver(xs);
  const lines = [...drops.map((points, index) => [...points, { x: xs[index], y }]), [{ x: left, y }, { x: right, y }]];
  const sample = (points: Point[]) => points.slice(1).flatMap((to, index) => {
    const from = points[index], steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 24));
    return Array.from({ length: steps + 1 }, (_, i) => ({ x: from.x + (to.x - from.x) * i / steps, y: from.y + (to.y - from.y) * i / steps }));
  });
  return { d: lines.map(points => points.map((point, index) => `${index ? 'L' : 'M'} ${at(point)}`).join(' ')).join(' '),
    points: lines.flatMap(sample) };
}

export function headLinkShape(style: HeadLinkStyle, heads: readonly InflectedHead[], labels: readonly Rect[]): InflectionCurve {
  const words = heads.map(head => head.word ?? head.label);
  return style === 'word-building' ? wordBracket(words, labels) : style === 'mutation' ? mutationPath(words[0], words[1], labels) : verbalInflectionCurve(heads[0], heads[1], labels);
}
