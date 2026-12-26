import { cubicIntersectsRect, type Cubic } from './curveClearance.ts';
import { sampleCubic } from './markGeometry.ts';
import type { Point, Rect } from './overlayGeometry.ts';

/** One head as painted: its category label, and its word when it shows one. */
export type InflectedHead = { label: Rect; word?: Rect | null };

export type InflectionCurve = { d: string; points: Point[] };

const GAP = 14, CLEARANCE = 8;

const overlaps = (a: Rect, b: Rect, pad: number) => a.x < b.x + b.width + pad && b.x < a.x + a.width + pad
  && a.y < b.y + b.height + pad && b.y < a.y + a.height + pad;
const sameBox = (a: Rect, b: Rect) => overlaps(a, b, 0) && Math.abs(a.x + a.width / 2 - b.x - b.width / 2) < 2;

/** Bjorkman's inflection curve: it drops from under the higher head and turns
 * into the near side of the head it inflects. Where another word stands in the
 * way it dips under that word and rises to the inflected head instead, and
 * where the heads stand in one column it bows out beside them. It carries no
 * words: the tree's own terminals say what gives the form and what takes it. */
export function verbalInflectionCurve(source: InflectedHead, target: InflectedHead, labels: readonly Rect[]): InflectionCurve {
  const to = target.word ?? target.label;
  const own = [source.label, source.word, target.label, target.word].filter((rect): rect is Rect => Boolean(rect));
  const obstacles = labels.filter(label => !own.some(rect => sameBox(rect, label)));
  const from = source.word ?? source.label;
  const start = { x: from.x + from.width / 2, y: from.y + from.height + GAP };
  const middle = { x: to.x + to.width / 2, y: to.y + to.height / 2 };
  const side = middle.x >= start.x ? 1 : -1;
  const near = { x: side > 0 ? to.x - GAP : to.x + to.width + GAP, y: middle.y };
  const under = { x: middle.x, y: to.y + to.height + GAP };
  const curves: Cubic[] = [];
  if ((near.x - start.x) * side > 34 && near.y > start.y + 24) curves.push({ source: start,
    control1: { x: start.x, y: near.y - 10 }, control2: { x: start.x + side * 40, y: near.y }, target: near });
  // Beside the heads only while they share a column; a bow over a wide span is a line through the words.
  if (middle.y > start.y && Math.abs(middle.x - start.x) < 170) for (const away of [-side, side]) for (const bow of [110, 170, 240]) {
    const edge = (rect: Rect) => away < 0 ? rect.x - 4 : rect.x + rect.width + 4;
    const end = { x: edge(to) + away * (GAP - 4), y: middle.y };
    curves.push({ source: { x: edge(from), y: from.y + from.height + 6 },
      control1: { x: Math[away < 0 ? 'min' : 'max'](edge(from), end.x) + away * bow, y: from.y + from.height + 70 },
      control2: { x: end.x + away * bow, y: middle.y - 40 }, target: end });
  }
  // A word hanging straight below the higher head: swing out beside its column, then in to the inflected head.
  if (near.y > start.y + 24) for (const bow of [160, 240, 340]) {
    const out = side > 0 ? from.x - 4 : from.x + from.width + 4;
    curves.push({ source: { x: out, y: from.y + from.height + 4 },
      control1: { x: out - side * bow, y: start.y + (near.y - start.y) * 0.45 }, control2: { x: out - side * bow * 0.45, y: near.y }, target: near });
    curves.push({ source: { x: out, y: from.y + from.height + 4 },
      control1: { x: out - side * bow, y: start.y + (near.y - start.y) * 0.6 }, control2: { x: out - side * 20, y: under.y + 130 }, target: under });
  }
  for (const depth of [80, 140, 220, 320, 440, 580]) curves.push({ source: start,
    control1: { x: start.x, y: Math.max(start.y, under.y) + depth }, control2: { x: under.x, y: Math.max(start.y, under.y) + depth }, target: under });
  const crossed = (curve: Cubic) => obstacles.filter(label => cubicIntersectsRect(curve, label, CLEARANCE)).length;
  // The accepted turn keeps ties; a later shape has to clear more words.
  const curve = curves.map((candidate, order) => ({ candidate, order, crossed: crossed(candidate) }))
    .sort((a, b) => a.crossed - b.crossed || a.order - b.order)[0].candidate;
  const points = sampleCubic(curve.source, curve.control1, curve.control2, curve.target, 40);
  const at = ({ x, y }: Point) => `${x.toFixed(1)},${y.toFixed(1)}`;
  const d = `M ${at(curve.source)} C ${at(curve.control1)} ${at(curve.control2)} ${at(curve.target)}`;
  return { d, points };
}
