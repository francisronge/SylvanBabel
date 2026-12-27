# Babel Roadmap

Status date: 2026-12-27

This page lists what is left to do, in order. Finished work and the reasons for
it are in Git history. Names and product boundaries are in
[CONTEXT.md](CONTEXT.md); other documents are listed in the
[documentation map](docs/README.md).

Babel must accommodate all languages. Test languages expose general
limitations; they never justify a language-specific syntactic rule.

## Current work order

Public Babel is live at [sylvanbabel.com](https://sylvanbabel.com) since 27
December 2026: the sentence box, Replay, and the Library of Babel. Its first
real parse, by Francis that day, was drawn and archived. What remains:

1. **Try it on a real phone**: a parse, Replay, and taking a book from the shelf.
2. **Finish the live smoke test**: one shared link, and one refused parse past
   the daily limit.

### Releasing

1. Merging to `main` builds it. `vercel.json` lets only `main` build, and Vercel
   allows 100 deployments a day.
2. A new build does not take the domain itself: check it at its own address,
   then promote it to sylvanbabel.com (Francis approves each release).
   Unpausing the project turns the automatic takeover back on; turn it off again.
3. Check that the live page's `babel-build` meta tag names the commit.

### What it runs on

- Vercel builds public Babel, which sends Claude Opus 5.6 at medium effort
  (Francis, 21 Dec 2026).
- Each visitor gets 5 parses a day and the whole site 100, with at most 1,400 a
  month, near $185. `BABEL_PARSE_DAILY_LIMIT_TOTAL` and
  `BABEL_PARSE_MONTHLY_LIMIT_TOTAL` change them. A failed parse is
  given back to the visitor. Counts live in Upstash Redis (`babel-parse-limits`);
  without it, no parse starts.
- Anthropic's Console stops the key at its monthly spend limit.
- Every hosted parse is archived in Cloudflare R2, without anything that names
  the visitor, and archiving stops at 9 GB.
- A bad release is rolled back by promoting the previous deployment, or by
  pausing production. The first launch build, `05f1a754`, is the oldest good
  one; anything before it is April's Babel.

## After launch

In no fixed order. Francis picks.

- **Benchmark.** Measure models' syntax, not their formatting. Report transport,
  format and linguistic results separately, so a model never loses a syntax
  point for a bookkeeping slip. `bench/` holds early plumbing with no claims in
  it; reduce it to what the first real run needs. Any published score needs
  reviewing syntacticians and a stated method.
- **One front end.** Replace the internal app with public Babel plus a local
  research menu for model, effort and framework. The public build must never
  import those controls.
- **Reviewed Derivational Corpus.** Promote chosen analyses from the Generation
  Archive, with provenance, review and corrections. Needs licensing decisions.
- **Recognition.** Measure how often Babel's existing relation pictures are
  wrong before adding any. Selection and coordination are the largest kinds
  with no picture; mockups come to Francis first.
- **One owner for a pronunciation** when a movement and a separate morphology
  claim name the same contributors. Until then the later relation shows it.
- **`forest` export** for LaTeX papers.

## Decisions Francis owns

The public model and its spending; prompt or contract changes; any recovery that
accepts output the contract rejects; deployment and publication; licensing;
models admitted to a benchmark; hosted sync; who may use a research workbench.

## Explicitly Not Active

Settled. Do not propose these again without new evidence.

- **Accepted Replay behavior.** A waiting phrase slides when its new parent is
  drawn above it; head movement plays before phrasal movement in one stage; a
  finished tree keeps the spacing of its stage's widest step; some phone
  landings first paint past the edge and the camera follows. Each accepted case
  is recorded with its approval in `tests/helpers/*Exceptions.mjs`.
- Gliding layout changes between Replay steps ("no glide.").
- Moving other marks to bring far plaques nearer ("Plaques: Ok.").
- Bending movement arrows or connector lines around words. Case arrows do bend.
- A model that names relations Babel left neutral (tried, "completely
  worthless").
- Canopy, Notes, X-bar, model controls or a research route in the public app.
- Automatic repair of unbalanced JSON brackets, and the payload transcriber.
- A model-authored final tree, a notes ledger or a fixed relation ontology.
- Server-side Library storage, accounts, collaboration or hosted sync.
- Uploading parses from self-hosted copies or forks.
- Side-by-side comparison of analyses.
- Provider calls in default verification.
