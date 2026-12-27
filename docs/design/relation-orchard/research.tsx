/** The research site's live figures. A page asks for one with data-figure. */
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Drawing,
  Mark,
  NameField,
  drawnWith,
  still,
  TreeVisualizer,
  Words,
  byCode,
  cases,
  copy,
  constituents,
  light,
  marks,
  ordered,
  renamed,
  slug,
  tiers,
  uses,
  verdict
} from './kit.tsx';
const ORCHARD = document.querySelector<HTMLElement>('[data-orchard]')!.dataset.orchard!;

/** One relation the reader can call anything, drawn live at its own moment in Replay. */
const examples: [string, string, number][] = [
  ['C', 'Control', 17],
  ['M1', 'Parasitic gap', 24],
  ['C2', 'Binding', 8],
  ['J', 'Theta roles', 20],
  ['A1', 'Movement', 16],
  ['G3', 'Argument sharing', 13]
];
const invented = ['Blicket', 'Tethering', 'Quorl', 'Mirroring', 'Zorp'];
function Rename({ brief }: { brief?: boolean }) {
  const [at, setAt] = useState(0),
    [name, setName] = useState<string | null>(null),
    [roles, setRoles] = useState<Record<string, string>>({}),
    turn = useRef(0),
    canvas = useRef<HTMLDivElement>(null),
    [used, setUsed] = useState<string[]>([]),
    [typing, setTyping] = useState(false),
    demo = useRef<any>(still ? null : 'waiting'),
    goal = useRef(''),
    caught = useRef(false);
  const [code, , step] = examples[at],
    own = cases[code].derivationStages.flatMap((s: any) => s.relations ?? [])[0];
  const [drawn, setDrawn] = useState<any>({});
  useEffect(() => {
    if (typing || (name !== null && !name.trim())) return;
    const id = setTimeout(() => setDrawn({ relation: name?.trim(), roles }), 180);
    return () => clearTimeout(id);
  }, [name, roles, typing]);
  const stages = useMemo(() => {
      const now = renamed(code, { 0: drawn });
      return { now, tier: tiers(now)[0] };
    }, [code, drawn]),
    names = useMemo(() => constituents(cases[code])[0], [code]);
  const stop = () => {
    clearTimeout(demo.current);
    demo.current = null;
    setTyping(false);
  };
  /** A click in the field finishes the name being typed there, so there is always a whole name to edit. */
  const settle = () => {
    if (typing) {
      setName(goal.current);
      caught.current = true;
    }
    stop();
  };
  /** Type a name into the field letter by letter, then let Babel draw it. */
  const type = (from: string, to: string) => {
    setTyping(true);
    goal.current = to;
    let s = from;
    const go = () => {
      const cut = !to.startsWith(s);
      s = cut ? s.slice(0, -1) : to.slice(0, s.length + 1);
      setName(s);
      if (s === to) {
        demo.current = null;
        setTyping(false);
      } else demo.current = setTimeout(go, cut ? 45 : 95);
    };
    go();
  };
  const make = () => {
    stop();
    const from = name ?? own.relation;
    let to = invented[turn.current++ % invented.length];
    if (to === from) to = invented[turn.current++ % invented.length];
    still ? setName(to) : type(from, to);
  };
  const pick = (i: number) => {
    stop();
    setAt(i);
    setName(null);
    setRoles({});
    setDrawn({});
  };
  const changed = (name !== null && name !== own.relation) || Object.keys(roles).some((k) => roles[k] !== k);
  useEffect(() => {
    const el = canvas.current!;
    let id = 0,
      first = true;
    const read = () => {
      if (!el.querySelector('path.branch')) return;
      setUsed(drawnWith(el));
      if (first) {
        first = false;
        if (demo.current === 'waiting') demo.current = setTimeout(make, 1500);
      }
    };
    const o = new MutationObserver(() => {
      clearTimeout(id);
      id = window.setTimeout(read, 120);
    });
    o.observe(el, { childList: true, subtree: true });
    return () => o.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps -- the first demonstration runs once, from the first example.
  }, []);
  useEffect(() => {
    canvas.current!.classList.remove('again');
    void canvas.current!.offsetWidth;
    canvas.current!.classList.add('again');
  }, [drawn]);
  const field = (v: string, set: (s: string) => void, leave: () => void, label: string) => (
    <NameField
      value={v}
      label={label}
      onType={(t) => {
        stop();
        set(t);
      }}
      onLeave={leave}
    />
  );
  return (
    <section className={'rename' + (brief ? ' brief' : '')}>
      {!brief && (
        <nav aria-label="Example">
          {examples.map(([c, n], i) => (
            <button key={c} aria-pressed={i === at} onClick={() => pick(i)}>
              {n}
            </button>
          ))}
        </nav>
      )}
      <div className="stage">
        <div className="claim">
          <p className="said" lang="mul">
            {byCode[code].sentence}
          </p>
          <label
            onPointerDown={settle}
            onFocus={settle}
            onClick={(e) => {
              if (caught.current) e.currentTarget.querySelector('input')!.select();
              caught.current = false;
            }}
            className={'name' + (typing ? ' typing' : '')}
          >
            {field(name ?? own.relation, setName, () => setName(null), 'Name of the relation')}
          </label>
          <p className="acts">
            <button onClick={make}>{copy.btn_invent}</button>
            {changed && !typing && (
              <button
                className="undo"
                onClick={() => {
                  setName(null);
                  setRoles({});
                }}
              >
                {copy.btn_restore}
              </button>
            )}
          </p>
          <p className="verdict" role="status">
            {typing || name?.trim() !== drawn.relation ? '' : verdict(stages.tier)}
          </p>
        </div>
        <div className="canvas" ref={canvas}>
          <div className="live babel-render-mount">
            <Suspense fallback={null}>
              <TreeVisualizer
                key={code}
                data={cases[code].data}
                sentence={cases[code].sentence}
                derivationStages={stages.now}
                animated
                autoPlay={false}
                initialReplayStep={step}
              />
            </Suspense>
          </div>
        </div>
        {!brief && (
          <div className="parts">
            <dl onPointerLeave={() => light(null)}>
              {Object.entries(own.anchors).map(([k, v]) => (
                <div key={code + k} onPointerEnter={() => light(v)}>
                  <dt>
                    {field(
                      roles[k] ?? k,
                      (s) => setRoles({ ...roles, [k]: s }),
                      () => setRoles(({ [k]: _, ...rest }) => rest),
                      'Role ' + k
                    )}
                  </dt>
                  <dd>
                    <Words v={v} names={names} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="used">
              {!typing &&
                used.map((m) => (
                  <a key={m} href={`${ORCHARD}#mark-${slug(m)}`}>
                    <Mark name={m} at="u" />
                  </a>
                ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/** Every relation in the orchard, with its name and without. */
function Nameless() {
  const [off, setOff] = useState(false),
    wall = useRef<HTMLDivElement>(null);
  // A name that would run past the wall's edge is set flush right instead.
  useEffect(() => {
    const fit = () => {
      const r = wall.current!.getBoundingClientRect().right;
      wall
        .current!.querySelectorAll('a')
        .forEach((a) => a.classList.toggle('end', a.getBoundingClientRect().left + a.querySelector('b')!.offsetWidth > r));
    };
    document.fonts.ready.then(fit);
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);
  return (
    <section className="nameless">
      <div className="say">
        <h2>{off ? copy.wall_off_title : copy.wall_title}</h2>
        <p>{off ? copy.wall_off_line : copy.wall_line}</p>
        <button className="act" onClick={() => setOff(!off)}>
          {off ? copy.wall_off_btn : copy.wall_btn}
        </button>
      </div>
      <div ref={wall} className={'wall' + (off ? ' off' : '')}>
        {ordered.map((t, i) => (
          <a
            key={t.code}
            href={`${ORCHARD}#${t.slug}`}
            aria-label={t.name}
            style={{ '--i': i } as any}
            data-lost={t.tiers.every((x: number) => x === 3) || undefined}
          >
            <Drawing t={t} plain />
            <b>{t.name.replace(/ \(.*\)$/, '')}</b>
          </a>
        ))}
      </div>
    </section>
  );
}

function Marks() {
  return (
    <section className="marks">
      <h2>{copy.marks_title}</h2>
      <p>{copy.marks_line}</p>
      <div className="shelf">
        {marks.map((m) =>
          uses[m].length ? (
            <a key={m} href={`${ORCHARD}#mark-${slug(m)}`}>
              <Mark name={m} at="r" />
            </a>
          ) : (
            <span key={m}>
              <Mark name={m} at="r" />
            </span>
          )
        )}
      </div>
    </section>
  );
}
// The tree here stands at one moment; the arrow keys belong to the reader, not to its hidden player.
addEventListener(
  'keydown',
  (e) => {
    if (/^(Arrow|Home$|End$| $)/.test(e.key)) e.stopImmediatePropagation();
  },
  true
);
const Row = () => (
  <div className="hung" aria-hidden="true">
    {['L1', 'G3', 'O2', 'C2', 'I1b'].map((c) => (
      <Drawing key={c} t={byCode[c]} />
    ))}
  </div>
);
const Few = () => (
  <div className="few" aria-hidden="true">
    {['Movement curve', 'Elliptic domain', 'Copy fork', 'Candidate rail', 'Nested association curves', 'Ranked scope hulls'].map((m) => (
      <Mark key={m} name={m} at="f" />
    ))}
  </div>
);
/** Each piece on the front page may name one of these figures; the piece's own page asks for the whole thing. */
const figures: Record<string, () => any> = {
  rename: () => <Rename brief />,
  trees: () => <Row />,
  marks: () => <Few />,
  'open-syntax': () => (
    <>
      <Rename />
      <Nameless />
      <Marks />
    </>
  )
};
document.querySelectorAll<HTMLElement>('[data-figure]').forEach((el) => {
  const F = figures[el.dataset.figure!];
  if (F) createRoot(el).render(<F />);
});
