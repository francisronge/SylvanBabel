---
description: For developers and coding agents
---

# Run it yourself

You need Node 24 and Chrome or Edge 98, Firefox 125, Safari 15.4, or newer. You can try the example sentence and explore the Library without an API key.

## Start locally

```sh
git clone https://github.com/francisronge/SylvanBabel.git
cd SylvanBabel
npm ci
npm run dev
```

Open [http://127.0.0.1:5177/](http://127.0.0.1:5177/) and submit the empty box to see “The farmer ate the pig.” in Replay. The Vite server also handles `/api/parse`, so you do not need a second process.

## The public app

Babel has one browser app. It uses Minimalism and shows each derivation in Replay. New analyses are saved automatically to the Library in your browser.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the public app with live reloading on port 5177. |
| `npm run build && npm start` | Builds the same app in `dist/` and serves it with Express at `http://127.0.0.1:3000/`. |

`npm run dev:public` and `npm run build:public` are aliases for `npm run dev` and `npm run build`.

When `NODE_ENV=production`, `npm start` ignores `.env` files, reads host environment variables, and pins `/api/parse` to the public request unless `BABEL_PUBLIC_REQUEST_ONLY=0`.

## API keys and models

The browser uses Claude Opus 5.6 at medium reasoning effort. To analyze your own sentences, copy [.env.example](https://github.com/francisronge/SylvanBabel/blob/main/.env.example) to `.env` if you don’t already have one.

```sh
cp .env.example .env
```

Set `ANTHROPIC_API_KEY` in `.env`, remove unused placeholder keys, and restart the server. Outside production, Babel reads `.env.local` and then `.env` at startup. Shell variables override both.

Without the key, the app still runs. Requests for new analyses return HTTP 500 with `API_KEY_MISSING`.

## What costs money

Analyzing a new sentence in the browser sends one request to Anthropic’s paid API. Babel never retries failed requests automatically.

### Free to use without a key

- Submitting the empty box (or `"The farmer ate the pig."`) in the public app loads [farmer-tree.json](https://github.com/francisronge/SylvanBabel/blob/main/public/farmer-tree.json).
- Opening the Library on a fresh browser loads 12 finished trees from [crimson-hexagon.json](https://github.com/francisronge/SylvanBabel/blob/main/public/library/crimson-hexagon.json). You can replay them, copy and edit them, and export them offline.
- Every automated test and `npm run verify:*` script is provider-free.

## Headless batch workbench

Run a set of sentences from the command line with one model and reasoning effort per batch. To compare models, repeat the batch with another model and a fresh output directory.

This example prepares two requests without contacting a provider.

```sh
npm run babel:batch -- \
  --sentence 'Mia laughed.' --sentence 'What did Mia see?' \
  --provider anthropic --model anthropic:claude-opus-5-6 --effort medium \
  --out .artifacts/example-batch
```

Open `.artifacts/example-batch/batch.json` for the status of each sentence. Each sentence has its own directory with the exact request and a record of the code that prepared it.

- For a longer list, replace the `--sentence` arguments with `--sentences sentences.txt`, one sentence per line.
- To send the requests, choose a fresh `--out` directory and add `--run`. The workbench saves the raw responses and the analyses that pass validation.
- To capture every Replay frame through the public app, install Chromium once with `npx --no-install playwright install chromium` and use `--run --render`.

For a live batch, set the key for your provider in the shell or in `.env`. You only need one key. Omit `--model` and `--effort` to use the defaults below.

| Provider | API key | Default model | Effort |
|---|---|---|---|
| `--provider anthropic` | `ANTHROPIC_API_KEY` | `anthropic:claude-opus-5-6` | medium |
| `--provider openai` | `OPENAI_API_KEY` | `openai:gpt-6.1-sol` | high |
| `--provider google` | `GEMINI_API_KEY` | `google:gemini-4-neon` | high |

API runs bill the selected key’s account. OpenAI and Google store the background job on their servers while Babel waits for it.

If you used the macOS Keychain item `Babel Anthropic API` for batches, use `--provider anthropic-keychain`. For a ChatGPT subscription, use `--provider codex`. Babel never switches credentials automatically.

See [Qualification runs](https://github.com/francisronge/SylvanBabel/blob/main/docs/qualification-runs.md) for supported models and output files.

## Check a change

Run only the test file or case covering your change:

```sh
node --test tests/<file>.test.mjs
node --test --test-name-pattern='<case name>' tests/browser/<spec>.test.mjs
```

Check that the case name appears in the output; Node prints a passing file even when a filter matches nothing. Typecheck, lint, or see which checks a branch reaches:

```sh
npm run typecheck
npm run lint
node scripts/ciChangeScope.mjs --base origin/main
```

Browser tests need Playwright binaries installed once:

```sh
npx --no-install playwright install chromium webkit
npm run verify:doctor
```

Keep full suites (`npm test`, `npm run verify:all`, `npm run verify:browser`) for CI, merge checks, or explicit requests. Full reference: [docs/verification.md](https://github.com/francisronge/SylvanBabel/blob/main/docs/verification.md).

## First-run problems

| Problem | Fix |
|---|---|
| Wrong Node version | Tests import `.ts` files via Node 24's type stripping, and `verify:doctor` rejects other major versions. Switch to Node 24 and re-run `npm ci`. |
| Port 5177 already in use | `vite.config.ts` sets `strictPort: true` and exits instead of switching ports. Stop the process using 5177. |
| `npm start` exits with a stale `dist/` error | Outside production, `server/index.js` checks `dist/index.html` build stamps against the checkout. Run `npm run build` or `npm run build:public`, or delete `dist/` to run the API only. |
| `403 FORBIDDEN_HOST` | Local runtimes admit only `localhost`, `*.localhost`, and IP addresses. Open `http://127.0.0.1:5177/`, or add your hostname to `BABEL_DEV_ALLOWED_HOSTS` (and `BABEL_LISTEN_HOST=0.0.0.0` for Express on another device). |
| Library save fails over HTTP on another host | Record hashing uses `crypto.subtle.digest`, which browsers restrict to `localhost`, `127.0.0.1`, or `https://`. |

## Rules for coding agents

Read [AGENTS.md](https://github.com/francisronge/SylvanBabel/blob/main/AGENTS.md) before editing. It says which file owns what. Do not break these constraints:

- Keep `replay/` free of React and component imports; its modules must import in Node.
- Never add or raise fault exceptions in `tests/helpers/*Exceptions.mjs`, and never regenerate `fixtures/normalized/` or `fixtures/replay-snapshots/` blind.
- Keep the Library browser-local; never add server-side storage for it.
- Treat provider endpoints, payloads, prompts, and route config as versioned contracts.
- Do not run full suites automatically after targeted local edits.
- Never substitute API keys or paid fallbacks during qualification runs.
