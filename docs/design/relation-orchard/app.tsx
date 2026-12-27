/** The Relation Orchard: every example tree on one page, each opening into Babel's own Replay with its source. */
import { Suspense, memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { orchardSourceCitations } from '../../research/relation-orchard/source-citations.ts';
import { orchardResearchImages, orchardSourcePreviewPath } from '../../research/relation-orchard/source-research-images.ts';
import {
  Drawing,
  Mark,
  NameField,
  TreeVisualizer,
  Words,
  cases,
  constituents,
  copy,
  families,
  flat,
  light,
  marks,
  ordered,
  renamed,
  slug,
  still,
  tiers,
  uses,
  verdict,
  type Tree
} from './kit.tsx';

const Specimen = memo(({ t, open }: { t: Tree; open: (t: Tree) => void }) => (
  <a
    className="tree"
    href={'#' + t.slug}
    id={'at-' + t.code}
    data-code={t.code}
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      open(t);
    }}
  >
    <Drawing t={t} />
    <strong>{t.name.replace(/ \(.*\)$/, '')}</strong>
    <em lang="mul">{t.sentence}</em>
  </a>
));

/** A family's trees in order, shared evenly between as few rows as hold them, so that none is left alone on a row. */
function Row({ trees, open }: { trees: Tree[]; open: (t: Tree) => void }) {
  const ref = useRef<HTMLDivElement>(null),
    shown = trees.map((t) => t.code).join();
  useLayoutEffect(() => {
    const row = ref.current!,
      all = [...row.children] as HTMLElement[];
    const share = () => {
      all.forEach((n) => (n.style.width = ''));
      // On a phone the stylesheet sets the columns.
      if (matchMedia('(max-width: 760px)').matches) return;
      const gap = parseFloat(getComputedStyle(row).columnGap),
        room = row.clientWidth,
        own = all.map((n) => Math.ceil(n.getBoundingClientRect().width));
      const slack = (from: number, to: number) => room - own.slice(from, to).reduce((a, b) => a + b, gap * (to - from - 1));
      // best[i]: the fewest rows for the first i trees, then the most even ones, and where the last of them starts.
      const best = [{ rows: 0, uneven: 0, from: 0 }];
      for (let to = 1; to <= all.length; to++)
        for (let from = to - 1; from >= 0; from--) {
          const left = slack(from, to);
          if (to - from > 4 || (left < 0 && to - from > 1)) break;
          const rows = best[from].rows + 1,
            uneven = best[from].uneven + left * left;
          if (!best[to] || rows < best[to].rows || (rows === best[to].rows && uneven < best[to].uneven)) best[to] = { rows, uneven, from };
        }
      for (let to = all.length; to; to = best[to].from) {
        const { from } = best[to],
          more = Math.max(0, Math.floor(slack(from, to) / (to - from)));
        for (let i = from; i < to; i++) all[i].style.width = own[i] + more + 'px';
      }
    };
    share();
    let width = row.clientWidth;
    const seen = new ResizeObserver(() => {
      if (row.clientWidth !== width) share();
      width = row.clientWidth;
    });
    seen.observe(row);
    let gone = false;
    document.fonts.ready.then(() => gone || share());
    return () => {
      gone = true;
      seen.disconnect();
    };
  }, [shown]);
  return (
    <div className="row" ref={ref}>
      {trees.map((t) => (
        <Specimen key={t.code} t={t} open={open} />
      ))}
    </div>
  );
}

/** One claim, role by role. Its name can be typed over; pointing at a role lights it in the tree. */
function Claim({
  claim,
  names,
  name,
  tier,
  rename
}: {
  claim: any;
  names: any;
  name?: string;
  tier?: number;
  rename: (s?: string) => void;
}) {
  const v = name ?? claim.relation;
  return (
    <section className="claim">
      <h3>
        <NameField value={v} label="Name of the relation" onType={rename} onLeave={() => rename()} />
        {name !== undefined && name !== claim.relation && <button onClick={() => rename()}>{copy.btn_restore}</button>}
      </h3>
      {name !== undefined && name !== claim.relation && (
        <p className="verdict" role="status">
          {tier && verdict(tier)}
        </p>
      )}
      <dl onPointerLeave={() => light(null)}>
        {Object.entries(claim.anchors ?? {}).map(([k, v]) => (
          <div key={k} className="role" onPointerEnter={() => light(v)}>
            <dt>{k}</dt>
            <dd>
              <Words v={v} names={names} />
            </dd>
          </div>
        ))}
        {Object.entries(claim.values ?? {}).map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{typeof v === 'string' ? v : flat(v).join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const Detail = memo(({ t, ready, show }: { t: Tree; ready: () => void; show: (m: string) => void }) => {
  const c = cases[t.code],
    s = orchardSourceCitations[t.code] as any,
    [said, setSaid] = useState<Record<number, string>>({}),
    [drawn, setDrawn] = useState<Record<number, string>>({});
  useEffect(() => {
    const id = setTimeout(() => setDrawn(said), 180);
    return () => clearTimeout(id);
  }, [said]);
  const stages = useMemo(
      () => renamed(t.code, Object.fromEntries(Object.entries(drawn).map(([i, n]) => [i, { relation: n.trim() }]))),
      [t.code, drawn]
    ),
    names = useMemo(() => constituents(c), [c]),
    tier = useMemo(() => tiers(stages), [stages]);
  const pic = s.image
    ? { src: s.image.path, alt: s.image.alt, own: true }
    : (orchardResearchImages[t.code] ?? [])
        .slice(0, 1)
        .map((p: any) => ({ src: orchardSourcePreviewPath(p.path), alt: p.label, own: false }))[0];
  useEffect(() => {
    let id = 0,
      n = 0;
    const look = () => {
      const g = document.querySelector('.live svg[data-babel-tree="true"]');
      if (g?.querySelector('path.branch') && n++ > 1) return ready();
      id = requestAnimationFrame(look);
    };
    look();
    return () => cancelAnimationFrame(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- `ready` is stable: App makes it once.
  }, [t]);
  return (
    <>
      <div className="live babel-render-mount">
        <Suspense fallback={null}>
          <TreeVisualizer
            data={c.data}
            sentence={c.sentence}
            derivationStages={stages}
            animated
            autoPlay={false}
            initialReplayStep={9999}
          />
        </Suspense>
      </div>
      <aside>
        <div className="head">
          <h2>{t.name}</h2>
          <p className="sentence" lang="mul">
            {t.sentence}
          </p>
        </div>
        <div className="facts">
          {t.marks.length > 0 && (
            <section className="with" aria-label="Drawn with">
              <div>
                {t.marks.map((m: string) => (
                  <button key={m} onClick={() => show(m)} title={`Trees that use ${m.toLowerCase()}`}>
                    <Mark name={m} at="d" />
                  </button>
                ))}
              </div>
            </section>
          )}
          {t.claims.map((k: any, i: number) => (
            <Claim
              key={i}
              claim={k}
              names={names[i]}
              name={said[i]}
              tier={said[i] === drawn[i] ? tier[i] : undefined}
              rename={(n) =>
                setSaid((o) => {
                  const x = { ...o };
                  if (n === undefined) delete x[i];
                  else x[i] = n;
                  return x;
                })
              }
            />
          ))}
          <figure>
            {pic && (
              <a href={s.url ?? './' + pic.src.replace(/^\.\//, '')} target="_blank" rel="noreferrer">
                <img className={pic.own ? '' : 'paper'} src={'./' + pic.src.replace(/^\.\//, '')} alt={pic.alt} />
              </a>
            )}
            <figcaption>
              {s.url ? (
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.citation}
                </a>
              ) : (
                s.citation
              )}
              {s.location ? `, ${s.location}` : ''}
            </figcaption>
          </figure>
        </div>
      </aside>
    </>
  );
});

const E = 'cubic-bezier(.3,.0,.1,1)';
/** Carry the outline between its place in the orchard and the place Babel draws it. */
function glide(t: Tree, out: boolean) {
  const from = document.querySelector(`#at-${t.code} .drawing`) as SVGSVGElement,
    live = document.querySelector('.live svg[data-babel-tree="true"]') as SVGSVGElement,
    g = live?.querySelector('path.branch') as SVGGraphicsElement;
  if (!from || !g || still) return null;
  const a = from.getBoundingClientRect(),
    m = g.getScreenCTM()!,
    [x0, y0, x1] = t.box,
    L = { x: m.a * x0 + m.e, y: m.d * y0 + m.f, w: m.a * (x1 - x0) };
  const ghost = from.cloneNode(true) as SVGSVGElement;
  ghost.classList.add('ghost');
  Object.assign(ghost.style, { left: L.x + 'px', top: L.y + 'px', width: L.w + 'px' });
  document.body.append(ghost);
  const small = { transform: `translate(${a.x - L.x}px,${a.y - L.y}px) scale(${a.width / L.w})` },
    big = { transform: 'none' };
  const run = ghost.animate(out ? [big, small] : [small, big], { duration: out ? 420 : 560, easing: E, fill: 'both' });
  return { ghost, run };
}

function App() {
  const [q, setQ] = useState(''),
    [t, setT] = useState<Tree | null>(null),
    [shown, setShown] = useState(false),
    [at, setAt] = useState(''),
    [mark, setMark] = useState<string | null>(null),
    [all, setAll] = useState(false);
  const box = useRef<HTMLInputElement>(null),
    cur = useRef<Tree | null>(null),
    fly = useRef(false);
  cur.current = t;
  const hits = useMemo(() => {
    const w = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return new Set(
      ordered
        .filter((t) => {
          const s = (
            t.name +
            ' ' +
            t.sentence +
            ' ' +
            t.citation +
            ' ' +
            t.group +
            ' ' +
            t.claims.map((c: any) => c.relation).join(' ')
          ).toLowerCase();
          return w.every((x) => s.includes(x));
        })
        .map((t) => t.code)
    );
  }, [q]);
  const list = ordered.filter((t) => hits.has(t.code) && (!mark || uses[mark].includes(t.code)));
  const open = useMemo(
    () =>
      (t: Tree, push = true) => {
        fly.current = !cur.current;
        setShown(false);
        setT(t);
        // Moving between trees keeps the entry's mark: a tree opened from a link has no Orchard page to go back to.
        if (push && cur.current) history.replaceState(history.state, '', '#' + t.slug);
        else if (push) history.pushState({ in: 1 }, '', '#' + t.slug);
      },
    []
  );
  const close = () => {
    const t = cur.current;
    if (!t) return;
    const g = glide(t, true);
    const el = document.getElementById('at-' + t.code);
    document.body.classList.remove('open');
    setShown(false);
    const end = () => {
      g?.ghost.remove();
      el?.classList.remove('away');
      setT(null);
    };
    el?.classList.toggle('away', !!g);
    g ? g.run.finished.then(end) : end();
  };
  const back = () =>
    history.state?.in ? history.back() : (history.replaceState(null, '', mark ? '#mark-' + slug(mark) : location.pathname), close());
  const ready = useMemo(
    () => () => {
      const t = cur.current;
      if (!t) return;
      const el = document.getElementById('at-' + t.code)!;
      const g = fly.current ? glide(t, false) : null;
      document.body.classList.add('open');
      if (!g) {
        setShown(true);
        const r = el.getBoundingClientRect();
        if (r.top < 80 || r.bottom > innerHeight) el.scrollIntoView({ block: 'center' });
        return;
      }
      el.classList.add('away');
      g.run.finished.then(() => {
        setShown(true);
        g.ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'both' }).finished.then(() => {
          g.ghost.remove();
          el.classList.remove('away');
        });
      });
    },
    []
  );
  const visit = (h: string) => {
    const from = cur.current;
    history.pushState({ in: 1 }, '', h || location.pathname);
    if (from) {
      document.body.classList.remove('open');
      setShown(false);
      last.current = null;
      setT(null);
    }
    setQ('');
    setMark(marks.find((m) => '#mark-' + slug(m) === h) ?? null);
    setAll(h === '#marks');
    scrollTo(0, 0);
  };
  const show = useMemo(() => (m: string) => visit('#mark-' + slug(m)), []);
  const last = useRef<Tree | null>(null);
  const go = (d: number) => {
    const l = list.includes(cur.current) ? list : ordered,
      i = l.indexOf(cur.current!),
      next = l[(i + d + l.length) % l.length];
    // A search can leave one tree, which is its own neighbour and is already open.
    if (next !== cur.current) open(next);
  };
  useEffect(() => {
    const here = () => {
      const h = location.hash.slice(1),
        f = ordered.find((t) => t.slug === h);
      if (f && f !== cur.current) open(f, false);
      else if (!f) {
        if (cur.current) close();
        const m = marks.find((m) => 'mark-' + slug(m) === h) ?? null;
        setMark(m);
        setAll(h === 'marks');
      }
    };
    here();
    addEventListener('popstate', here);
    return () => removeEventListener('popstate', here);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- one listener for the page's life; it reads the tree from `cur`.
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = e.target === box.current;
      if (cur.current) {
        if (e.key === 'Escape') {
          e.preventDefault();
          const f = document.activeElement as HTMLElement;
          f?.tagName === 'INPUT' && f.closest('.claim') ? f.blur() : back();
        }
        return;
      }
      if (e.key === '/' && !typing) {
        e.preventDefault();
        box.current?.focus();
        return;
      }
      if (e.key === 'Escape' && typing) {
        setQ('');
        box.current?.blur();
        return;
      }
      if (typing) {
        if (e.key === 'Enter' || e.key === 'ArrowDown') {
          const f = document.querySelector('.tree') as HTMLElement;
          if (e.key === 'Enter' && f) f.click();
          else f?.focus();
          e.preventDefault();
        }
        return;
      }
      if (!e.key.startsWith('Arrow') || e.metaKey || e.altKey) return;
      const all = [...document.querySelectorAll<HTMLElement>('.tree')],
        me = document.activeElement?.closest('.tree') as HTMLElement;
      if (!me) {
        const f = all.find((x) => x.getBoundingClientRect().top > 60);
        if (f) {
          e.preventDefault();
          f.focus();
        }
        return;
      }
      e.preventDefault();
      const i = all.indexOf(me);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        all[i + (e.key === 'ArrowRight' ? 1 : -1)]?.focus();
        return;
      }
      const mid = (x: HTMLElement) => {
          const r = x.getBoundingClientRect();
          return [r.left + r.width / 2, r.top];
        },
        [x, y] = mid(me),
        down = e.key === 'ArrowDown';
      const rows = all.map((n) => ({ n, p: mid(n) })).filter((o) => (down ? o.p[1] > y + 20 : o.p[1] < y - 20));
      if (!rows.length) return;
      const edge = down ? Math.min(...rows.map((o) => o.p[1])) : Math.max(...rows.map((o) => o.p[1]));
      rows
        .filter((o) => Math.abs(o.p[1] - edge) < 20)
        .sort((a, b) => Math.abs(a.p[0] - x) - Math.abs(b.p[0] - x))[0]
        .n.focus();
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- one listener for the page's life; it reads the tree from `cur`.
  }, []);
  useEffect(() => {
    const mark = () => {
      let g = '';
      document.querySelectorAll<HTMLElement>('.family').forEach((f) => {
        if (!g || f.getBoundingClientRect().top < innerHeight * 0.35) g = f.dataset.name!;
      });
      setAt(g);
    };
    mark();
    addEventListener('scroll', mark, { passive: true });
    return () => removeEventListener('scroll', mark);
  }, [q]);
  useEffect(() => {
    if (!t && last.current) document.getElementById('at-' + last.current.code)?.focus({ preventScroll: true });
    last.current = t;
  }, [t]);
  useEffect(() => {
    const on = document.querySelector('.rail [aria-current]') as HTMLElement,
      row = on?.parentElement;
    if (row && row.scrollWidth > row.clientWidth)
      row.scrollTo({ left: on.offsetLeft - row.offsetLeft - 20, behavior: still ? 'auto' : 'smooth' });
  }, [at]);
  useLayoutEffect(() => {
    if (still) return;
    document.body.classList.add('grow');
    const id = setTimeout(() => document.body.classList.remove('grow'), 2600);
    return () => clearTimeout(id);
  }, []);
  return (
    <>
      <div className="orchard" inert={!!t || undefined}>
        <header>
          <a href="../../play/">
            <img src="./assets/mark.webp" alt="" />
            Sylvan Babel
          </a>
          <nav aria-label="Site">
            <a href="./orchard.html" aria-current="page">
              Orchard
            </a>
            <a href="../">Research</a>
          </nav>
        </header>
        <div className="top">
          <h1>Relation Orchard</h1>
          <p>{copy.orchard_sub}</p>
        </div>
        <div className="rail">
          <svg className="glass" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M12.7 12.7 17 17" />
          </svg>
          <input
            ref={box}
            type="search"
            value={q}
            onChange={(e) => {
              if (all || mark) visit('');
              setQ(e.target.value);
              scrollY > 300 && scrollTo(0, 0);
            }}
            placeholder={copy.search}
            aria-label="Find a relation, a sentence or a paper"
          />
          <nav aria-label="Families">
            {families.map((f: string) => {
              const on = !!mark || all || list.some((t) => t.group === f);
              return (
                <button
                  key={f}
                  disabled={!on}
                  aria-current={on && !all && !mark && at === f ? 'true' : undefined}
                  onClick={() => {
                    const away = all || mark;
                    if (away) visit('');
                    const to = () =>
                      document.querySelector(`[data-name="${f}"]`)?.scrollIntoView({ behavior: still || away ? 'auto' : 'smooth' });
                    away ? setTimeout(to, 60) : to();
                  }}
                >
                  {f}
                </button>
              );
            })}
            <button className="to-marks" aria-current={all || mark ? 'true' : undefined} onClick={() => visit('#marks')}>
              Primitives
            </button>
          </nav>
        </div>
        <main>
          {all && (
            <section className="family marks">
              <h2>Primitives</h2>
              <p>{copy.orchard_marks_line}</p>
              <div className="shelf">
                {marks.map((m) =>
                  uses[m].length ? (
                    <a
                      key={m}
                      href={'#mark-' + slug(m)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey) return;
                        e.preventDefault();
                        show(m);
                      }}
                    >
                      <Mark name={m} at="g" />
                    </a>
                  ) : (
                    <span key={m}>
                      <Mark name={m} at="g" />
                    </span>
                  )
                )}
              </div>
            </section>
          )}
          {mark && (
            <div className="chosen">
              <Mark name={mark} at="c" />
              <p>{list.length === 1 ? '1 tree' : list.length + ' trees'}</p>
              <button onClick={() => visit('#marks')}>{copy.all_marks}</button>
            </div>
          )}
          {!all &&
            families.map((f: string) => {
              const l = list.filter((t) => t.group === f);
              return l.length ? (
                <section className="family" key={f} data-name={f}>
                  <h2>{f}</h2>
                  <Row trees={l} open={open} />
                </section>
              ) : null;
            })}
          {!all && !list.length && <p className="none">{copy.none}</p>}
        </main>
      </div>
      {t && (
        <div className={'detail' + (shown ? ' shown' : '')}>
          <div className="bar">
            <button onClick={back}>‹&ensp;Orchard</button>
            <span>
              <button aria-label="Previous relation" onClick={() => go(-1)}>
                ‹
              </button>
              <button aria-label="Next relation" onClick={() => go(1)}>
                ›
              </button>
            </span>
          </div>
          <Detail key={t.code} t={t} ready={ready} show={show} />
        </div>
      )}
    </>
  );
}
const Ink = () => (
  <svg className="defs" aria-hidden="true">
    <filter id="ink" colorInterpolationFilters="sRGB">
      <feColorMatrix values="-1 0 0 0 1 0 -1 0 0 1 0 0 -1 0 1 0 0 0 1 0" />
      <feColorMatrix type="hueRotate" values="180" />
      <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 1 1 1 0 -.12" />
    </filter>
  </svg>
);
createRoot(document.getElementById('app')!).render(
  <>
    <Ink />
    <App />
  </>
);
