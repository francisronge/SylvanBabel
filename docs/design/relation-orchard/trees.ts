/** The Orchard's cards, written the way Babel's prompt asks a model to write a derivation. */
import { rawCases, archivedExampleArchetypes } from '../visual-relations-lab-cards.ts';
import text from './statements.json' with { type: 'json' };
type N = any;
const code = (c: any) => c.archetype.split('.')[0];
export const written = structuredClone(rawCases.filter((c) => !archivedExampleArchetypes.has(code(c)))) as any[];
/** One word is one node: a head whose only daughter is its own word, or an empty mark, takes that daughter in. */
const one = (n: N, to: Record<string, string>): N => {
  const [d] = n.children ?? [];
  if (n.children?.length === 1 && !d.children?.length && (d.label === '∅' || d.label === d.word || /^t[₀-₉]*$/.test(d.label))) {
    to[d.id] = n.id;
    const { children, ...own } = n;
    return {
      ...own,
      ...(d.word ? { word: d.word } : /^t/.test(d.label) ? { word: d.label } : {}),
      ...(d.silent || n.silent ? { silent: true } : {}),
      ...(d.lineageId && !n.lineageId ? { lineageId: d.lineageId } : {}),
      ...(d.tokenIndex !== undefined ? { tokenIndex: d.tokenIndex } : {})
    };
  }
  return n.children ? { ...n, children: n.children.map((c: N) => one(c, to)) } : n;
};
const find = (n: N, id: string): N => (n.id === id ? n : n.children?.map((c: N) => find(c, id)).find(Boolean));
const swap = (n: N, id: string, to: N): N =>
  n.id === id ? to : n.children ? { ...n, children: n.children.map((c: N) => swap(c, id, to)) } : n;
/** The lower occurrence as it stood before it moved: the landing's words under its own ids. */
const before = (low: N, high: N): N => {
  const { silent, word, tokenIndex, ...n } = low;
  return {
    ...n,
    ...(high.word ? { word: high.word } : {}),
    ...(high.silent ? { silent: true } : {}),
    ...(low.children ? { children: low.children.map((c: N, i: number) => before(c, high.children[i])) } : {})
  };
};
const leaf = (id: string, label: string, word?: string, silent?: boolean): N => ({
    id,
    label,
    ...(word ? { word } : {}),
    ...(silent ? { silent } : {})
  }),
  node = (id: string, label: string, ...children: N[]): N => ({ id, label, children });
const fix: Record<string, (c: any) => void> = {
  // The figure splits a clitic; an auxiliary beside it would be a word the sentence does not have.
  H3: (c) => {
    c.sentence = '-su-e';
    const [a, b] = c.derivationStages;
    a.workspaceForest = [find(a.workspaceForest[0], 'clitic_fission_input')];
    b.workspaceForest = [find(b.workspaceForest[0], 'cliticp_fission_output')];
  },
  H6: (c) => {
    const [a, b] = c.derivationStages,
      cp = find(a.workspaceForest[0], 'cp_emb_cyclic_licensed'),
      edge = cp.children[0],
      bar = cp.children[1],
      base = 'dp_which_book_cyclic_licensed_base';
    a.workspaceForest = [cp];
    b.statement = 'The matrix clause is built, and which book moves on to its edge.';
    b.stageRecord =
      'Mia said is built above the embedded clause. AbarMove then moves which book from the embedded CP edge to matrix Spec,CP. The embedded edge occurrence becomes silent and the matrix occurrence is pronounced.';
    c.derivationStages.unshift({
      statement: 'The embedded clause is assembled with which book in object position.',
      stageRecord: 'Which book is pronounced as the object of read. The edge of the embedded CP is still empty.',
      relations: [],
      workspaceForest: [swap(bar, base, before(find(bar, base), edge))]
    });
  },
  L3: (c) => {
    const root = c.derivationStages[0].workspaceForest[0],
      [high, bar] = root.children;
    c.derivationStages.unshift({
      statement: 'The verb phrase is assembled below the by-phrase.',
      stageRecord:
        'Read the book is pronounced below by Noa, which stands between the internal argument and the subject position. Nothing has moved yet.',
      relations: [],
      workspaceForest: [swap(bar, high.id === 'vp_carrier_high' ? 'vp_carrier_low' : '', before(find(bar, 'vp_carrier_low'), high))]
    });
  },
  O1B: (c) => {
    const dp = (k: string, the: string, gone?: boolean) => ({
      ...node('dp_students_' + k, 'DP', leaf('d_the_' + k, 'D', the, gone), {
        ...node('np_students_' + k, 'NP', leaf('n_students_' + k, 'N', 'students', gone)),
        ...(gone ? { silent: true } : {})
      }),
      ...(gone ? { silent: true } : {})
    });
    const tree = (gone: boolean) =>
      node(
        'andp_deletion',
        '&P',
        node(
          'tp_first_deletion',
          'TP',
          dp('first', 'The'),
          node(
            'tbar_first_deletion',
            "T'",
            leaf('t_first_deletion', 'T', '[past]', true),
            node('vp_first_deletion', 'VP', leaf('v_sang_deletion', 'V', 'sang'))
          )
        ),
        node(
          'andbar_deletion',
          "&'",
          leaf('and_deletion', '&', 'and'),
          node(
            'tp_second_deletion',
            'TP',
            dp('second', 'the', gone),
            node(
              'tbar_second_deletion',
              "T'",
              leaf('t_second_deletion', 'T', '[past]', true),
              node('vp_second_deletion', 'VP', leaf('v_left_deletion', 'V', 'left'))
            )
          )
        )
      );
    c.sentence = 'The students sang and left';
    c.derivationStages = [
      {
        statement: 'Two full clauses are coordinated, each with its own subject.',
        stageRecord:
          'The students is the subject of sang and again the subject of left. Both occurrences are pronounced before PF deletion.',
        relations: [],
        workspaceForest: [tree(false)]
      },
      {
        statement: 'The second subject is deleted at PF.',
        stageRecord:
          'EllipsisDeletion targets the subject DP of left, which repeats the subject of sang. Its determiner and noun become unpronounced while the DP keeps its structure.',
        relations: [{ relation: 'EllipsisDeletion', anchors: { domain: 'dp_students_second' } }],
        workspaceForest: [tree(true)]
      }
    ];
  }
};
export const changed: Record<string, number> = {};
for (const c of written) {
  const k = code(c),
    to: Record<string, string> = {};
  c.derivationStages = c.derivationStages.map((s: any, i: number) => {
    const n = (text as any)[k]?.[i];
    return {
      ...s,
      statement: n?.[0] ?? s.statement,
      stageRecord: n?.[1] ?? s.stageRecord,
      workspaceForest: s.workspaceForest.map((r: N) => one(r, to))
    };
  });
  changed[k] = Object.keys(to).length;
  const at = (o: any) =>
    o && Object.fromEntries(Object.entries(o).map(([r, v]: any) => [r, Array.isArray(v) ? v.map((i) => to[i] ?? i) : (to[v] ?? v)]));
  c.derivationStages = c.derivationStages.map((s: any) => ({
    ...s,
    relations: (s.relations ?? []).map((r: any) => ({
      ...r,
      anchors: at(r.anchors),
      ...(r.priorAnchors ? { priorAnchors: at(r.priorAnchors) } : {})
    }))
  }));
  c.data = one(c.data, to);
  fix[k]?.(c);
  if (fix[k]) c.data = c.derivationStages.at(-1).workspaceForest[0];
}
