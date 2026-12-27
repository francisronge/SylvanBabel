/**
 * What the Orchard and the research site share: the example trees, their
 * outline drawings and the marks. drawings.json holds each tree's outline as
 * Babel drew its last frame, with its lettering left out, and `z` where the
 * drawing changes once the relation has a name Babel does not know.
 */
import { lazy, memo, useLayoutEffect, useRef } from 'react';
import { toRendererStages } from '../visual-relations-lab-adapter.ts';
import { written } from './trees.ts';
import { PrimitiveSpecimen, visualPrimitiveNames } from '../visual-relations-vocabulary.tsx';
import { findRelationRegistryEntry } from '../../../replay/relationDispatch/relationRegistry.js';
import { productionRelationRegistry } from '../../../replay/relationDispatch/productionRegistry.js';
import { compileRelationRenderPlan } from '../../../replay/relations/renderPlanCompiler.ts';
import { planItemRelationRefs } from '../../../replay/relations/renderPlan.ts';
import selectors from './mark-selectors.json';
import copy from './copy.json';
import field from './drawings.json';
export type Tree = any;
export const TreeVisualizer = lazy(() => import('../../../components/TreeVisualizer')) as any;
const code = (c: any) => c.archetype.split('.')[0];
export const cases: Record<string, any> = Object.fromEntries(written.map((c) => [code(c), c]));
export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const trees: Tree[] = (field as any).trees.map((t: any) => {
  const name = t.title.replace(/ \/ /g, ' and ');
  return { ...t, name, slug: slug(name) };
});
export const families: string[] = (field as any).families,
  uses: Record<string, string[]> = (field as any).uses;
export const ordered: Tree[] = families.flatMap((f) => trees.filter((t) => t.group === f));
export const byCode: Record<string, Tree> = Object.fromEntries(trees.map((t) => [t.code, t]));
export const marks: string[] = visualPrimitiveNames as any;
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Drawn size: a bigger derivation is a bigger tree, without letting the largest crowd out the rest. */
export const size = (t: Tree) => {
  const w = t.box[2] - t.box[0];
  return (247 * Math.pow(w / 3000, 0.56)) / w;
};
const view = (b: number[]) => `${b[0]} ${b[1]} ${b[2] - b[0]} ${b[3] - b[1]}`;
/** A tree in outline. `plain` adds what Babel draws once the relation has a name it does not know. */
export const Drawing = memo(({ t, plain }: { t: Tree; plain?: boolean }) => {
  const [x0, , x1] = t.box,
    k = size(t);
  const own = (
    <svg className="drawing" viewBox={view(t.box)} style={{ width: `calc(${(x1 - x0) * k}px*var(--k))` }} aria-hidden="true">
      <path className="b" d={t.b} />
      <g className="m" dangerouslySetInnerHTML={{ __html: t.m }} />
    </svg>
  );
  if (!plain) return own;
  return (
    <span className="two">
      {own}
      <svg className="drawing alt" viewBox={view(t.z?.box ?? t.box)} aria-hidden="true">
        <path className="b" d={t.z?.b ?? t.b} />
        <g className="m" dangerouslySetInnerHTML={{ __html: t.z?.m ?? t.m }} />
      </svg>
    </span>
  );
});

/** One of the marks relations are drawn with, from the renderer's own parts, framed so that small ones can be read. */
export const Mark = memo(({ name, at }: { name: string; at: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const frame = () => {
      const svg = ref.current?.querySelector('svg');
      if (!svg) return;
      if (name === 'Verdict glyph')
        svg.querySelectorAll('text').forEach((t) => {
          t.textContent = '*';
        }); // the glyph the trees carry
      let x0 = 1e9,
        y0 = 1e9,
        x1 = -1e9,
        y1 = -1e9;
      const inv = svg.getScreenCTM()?.inverse();
      if (!inv) return;
      svg.querySelectorAll<SVGGraphicsElement>('path,rect,ellipse,circle,line,text,polygon').forEach((e) => {
        if (e.closest('defs,marker,mask,clipPath')) return;
        const q = e.getBBox(),
          m = inv.multiply(e.getScreenCTM()!);
        for (const [x, y] of [
          [q.x, q.y],
          [q.x + q.width, q.y],
          [q.x, q.y + q.height],
          [q.x + q.width, q.y + q.height]
        ]) {
          const X = m.a * x + m.c * y + m.e,
            Y = m.b * x + m.d * y + m.f;
          x0 = Math.min(x0, X);
          x1 = Math.max(x1, X);
          y0 = Math.min(y0, Y);
          y1 = Math.max(y1, Y);
        }
      });
      if (x1 < x0) return;
      const w = Math.max(120, x1 - x0 + 34, ((y1 - y0 + 30) * 16) / 9),
        h = (w * 9) / 16;
      svg.setAttribute('viewBox', `${(x0 + x1 - w) / 2} ${(y0 + y1 - h) / 2} ${w} ${h}`);
    };
    document.fonts.ready.then(frame);
    frame();
  }, [name]);
  return (
    <span className="mark" ref={ref}>
      <PrimitiveSpecimen name={name as any} markerNamespace={at} />
    </span>
  );
});

/** The one unpronounced word of a silent constituent, such as PRO. */
const quiet = (n: any): string =>
  n?.word
    ? /^[∅Ø]$/.test(n.word)
      ? ''
      : n.word.replace(/_(\d)/g, (_: string, d: string) => '₀₁₂₃₄₅₆₇₈₉'[+d])
    : [...new Set((n?.children ?? []).map(quiet).filter(Boolean))].join(' ');
/** Constituents by the id the model gave them, category and words, one set for each claim as the tree stood when it was made. */
export function constituents(c: any): any[] {
  const read = (forest: any[], before: any) => {
    const map: Record<string, { label: string; words: string }> = { ...before };
    const walk = (n: any): string => {
      const kids = (n.children ?? []).map(walk).filter(Boolean).join(' ');
      const own = n.word && !n.silent && !/^[∅Ø]$/.test(n.word) ? n.word : '';
      const words = [kids, own].filter(Boolean).join(' ');
      map[n.id] = { label: n.label ?? '', words: words || quiet(n) };
      return words;
    };
    forest.forEach(walk);
    return map;
  };
  let seen = {};
  return c.derivationStages.flatMap((s: any) => {
    seen = read(s.workspaceForest, seen);
    const now = seen;
    return (s.relations ?? []).map(() => now);
  });
}
export const flat = (v: any): string[] =>
  typeof v === 'string'
    ? [v]
    : Array.isArray(v)
      ? v.flatMap(flat)
      : v && typeof v === 'object'
        ? Object.values(v).flatMap(flat)
        : [String(v)];
export const light = (v: any) => {
  const ids = (JSON.stringify(v)?.match(/"([^"]+)"/g) ?? []).map((s) => s.slice(1, -1));
  document.querySelectorAll('.live [data-node-group-id]').forEach((g) =>
    g.classList.toggle(
      'lit',
      ids.some((id) => {
        const n = g.getAttribute('data-node-group-id');
        return n === id || n === id + '::__leaf';
      })
    )
  );
};
export const Words = ({ v, names }: { v: any; names: any }) => (
  <>
    {flat(v).map((id, i) => {
      const n = names[id];
      return (
        <span key={i}>
          {n ? (
            <>
              {n.label}
              {n.words && n.words !== n.label && <i> {n.words}</i>}
            </>
          ) : (
            id
          )}
        </span>
      );
    })}
  </>
);

export type Names = { relation?: string; roles?: Record<string, string> };
/** The derivation with its relations, or their roles, called something else. */
export function renamed(code: string, by: Record<number, Names>) {
  let i = 0;
  return toRendererStages(
    cases[code].derivationStages.map((s: any) => ({
      ...s,
      relations: (s.relations ?? []).map((r: any) => {
        const n = by[i++];
        if (!n) return r;
        const g = (o: any) => o && Object.fromEntries(Object.entries(o).map(([k, v]) => [n.roles?.[k] || k, v]));
        return {
          ...r,
          relation: n.relation || r.relation,
          anchors: g(r.anchors),
          ...(r.values ? { values: g(r.values) } : {}),
          ...(r.priorAnchors ? { priorAnchors: g(r.priorAnchors) } : {})
        };
      })
    }))
  );
}
/** What the compiled drawing makes of each claim: 1 known by name, 1.5 known but given other roles, 2 recovered from its parts, 2.5 only partly, 3 left neutral. */
export function tiers(stages: any[]): number[] {
  const drawn = new Set<string>(),
    loose = new Set<string>();
  for (const f of compileRelationRenderPlan(stages).frames)
    for (const i of f.items as any[])
      for (const r of planItemRelationRefs(i)) (i.kind === 'fallback' ? loose : drawn).add(r.stageIndex + ':' + r.relationIndex);
  return stages.flatMap((s, si) =>
    (s.relations ?? []).map((r: any, ri: number) => {
      const at = si + ':' + ri,
        whole = drawn.has(at) && !loose.has(at);
      return findRelationRegistryEntry(productionRelationRegistry, r.relation) ? (whole ? 1 : 1.5) : whole ? 2 : drawn.has(at) ? 2.5 : 3;
    })
  );
}
/** A name field a reader can type over: a click takes the whole name, as an address bar does, and an emptied field gives the old name back. */
export function NameField({
  value,
  onType,
  onLeave,
  label
}: {
  value: string;
  onType: (s: string) => void;
  onLeave?: () => void;
  label: string;
}) {
  const fresh = useRef(false);
  return (
    <input
      value={value}
      aria-label={label}
      spellCheck={false}
      autoComplete="off"
      autoCapitalize="off"
      size={Math.max(3, value.length)}
      onPointerDown={(e) => {
        fresh.current = document.activeElement !== e.currentTarget;
      }}
      onClick={(e) => {
        const i = e.currentTarget;
        if (fresh.current && i.selectionStart === i.selectionEnd) i.select();
        fresh.current = false;
      }}
      onChange={(e) => onType(e.target.value)}
      onBlur={() => {
        if (!value.trim()) onLeave?.();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') e.currentTarget.blur();
      }}
    />
  );
}
export { copy };
export const verdict = (tier: number) =>
  tier === 1 ? copy.known : tier === 1.5 ? copy.mismatch : tier === 2 ? copy.recovered : tier === 2.5 ? copy.partly : copy.unknown;
/** The marks on a drawn tree, read off the drawing itself. */
export const drawnWith = (root: Element): string[] =>
  marks.filter(
    (m) =>
      m !== 'Lens emphasis' && m !== 'Forest light' && [...root.querySelectorAll((selectors as any)[m])].some((e) => !e.closest('defs'))
  );
