# Qualification runs

How to generate real model analyses for development and qualification. The
rules that govern qualification batches are in `CONTEXT.md`.

## Accounts

For batches, put the selected provider’s API key in the shell, `.env.local` or
`.env` in the project root, in that order of precedence. Production reads only
the environment. API usage is billed to the key’s account. No runner tries
another credential if the selected one is missing or rejected.

| Batch provider | Credential | Default model | Default effort |
|---|---|---|---|
| `anthropic` | `ANTHROPIC_API_KEY` | `anthropic:claude-opus-5-6` | medium |
| `openai` | `OPENAI_API_KEY` | `openai:gpt-6.1-sol` | high |
| `google` | `GEMINI_API_KEY` | `google:gemini-4-neon` | high |
| `anthropic-keychain` | macOS Keychain item `Babel Anthropic API` | `anthropic:claude-opus-5-6` | medium |
| `codex` | ChatGPT subscription login | `openai:gpt-6.1-sol` | high |

**Existing batch scripts** using the Keychain need `--provider anthropic-keychain`.
The one-off qualification commands retain their existing defaults. For project
qualification runs, use these accounts unless the user explicitly authorizes another.

- OpenAI: `npm run qualification:codex` with the user's Codex (ChatGPT
  subscription) login. Never substitute API-key requests or a paid fallback
  without the user's explicit authorization.
- Anthropic: `npm run qualification:anthropic` with the API key in the macOS
  Keychain item `Babel Anthropic API`, whose Console organization receives the
  Max plan's API credits. Never use another key or organization without
  the user's explicit authorization.

Keep credentials out of artifacts, repositories and public CI.

## Headless batch workbench

The internal research surface is headless. Run a fixed sentence set through one
provider, model and reasoning effort with no browser controls, retries or silent
rewrites.

```sh
npm run babel:batch -- --sentences sentences.txt \
  --provider anthropic --model anthropic:claude-opus-5-6 --effort medium \
  --out /tmp/babel-batch --run --render
```

To use Gemini or OpenAI, replace the provider line with `--provider google` or
`--provider openai` and omit the Claude model and effort. The OpenAI API also
accepts `openai:gpt-6-astra` and `openai:gpt-6-sol`. GPT-6.3 Astra and
`ultra` effort are available only through Codex on supported models.
Gemini accepts `low`, `medium`, `high` and `xhigh` for `--effort`.

The workbench writes one artifact directory per sentence, preserves the exact request, raw response,
normalized analyses and provenance, and records the batch in `batch.json`.
Without `--run` it prepares those requests without credentials or network access.
`--render` captures every successful analysis and Replay frame through the real
public Babel app and renderer. It requires `--run` and a fresh output directory.

## One-off qualification runners

For a single provider request, the runners remain available directly for
contract-level checks. The batch workbench above is the current internal
workflow. Historical outputs remain readable by the review tooling.

```sh
npm run qualification:codex -- --sentence 'Mia laughed.' \
  --out /tmp/babel-sol-check --run
npm run qualification:anthropic -- --sentence 'Mia laughed.' \
  --out /tmp/babel-opus-check --run
npm run qualification:review -- --run /tmp/babel-sol-check
```

- Each invocation needs a new output directory and makes exactly one request,
  with no retries or model fallbacks.
- Omit `--run` to save and inspect the request without credentials or network.
- The CLI requires committed contract sources; `--working-tree` fingerprints
  uncommitted ones instead.
- Codex defaults to GPT-6.1 Sol at high effort; `--model openai:gpt-6-astra`
  selects GPT-6 Astra and `--model openai:gpt-6-sol` GPT-6 Sol. `--auth-file`
  selects another Codex login (default
  `$CODEX_HOME/auth.json` or `~/.codex/auth.json`). An expired token needs a
  fresh `codex login`.
- Anthropic defaults to what public Babel sends: Claude Opus 5.6 at medium
  effort. Other models default to high. The qualification-only catalog also
  accepts `anthropic:claude-fable-5-2`.
- The Codex runner accepts `openai:gpt-6.3-astra` for qualification. It is not
  added to Babel's public generation route by this change.

## What the runners send

The Codex runner sends Babel's exact prompts to the Codex Responses endpoint. It
launches no agent and loads no Codex instructions, history, tools, skills, project
files or profile configuration; it reads only the login file, in memory. The
subscription endpoint requires streaming and `store: false`; background polling
and the API output-token limit are omitted and recorded as transport differences.
These are subscription development checks, not verification of the public API
route or proof that the backend behaves identically to the paid API.

The Anthropic runner sends the request Babel's Anthropic route builds, adding only
`stream: true`. The one-off command reads the Keychain by default. Pass
`--env-key` to use `ANTHROPIC_API_KEY` instead.

The OpenAI Responses and Gemini Interactions APIs run in the background with
`store: true`. The provider stores the job. Babel submits one generation per
sentence and polls its ID until it finishes. Each run saves the final response
in `response.json` and the extracted text in `output.txt`.

All runners send Babel's prompts unchanged. They apply Babel's spelling check
through `contractQualification/spelloutArtifacts.js`. The analyses that pass
become one attempt over their shared word list; each analysis that fails is
recorded as its own attempt, and `spellout.json` keeps the alignment. (The app
instead rejects a response when any analysis fails the check, except an analysis
whose words are the sentence's in another order: it shows that one as an invalid
analysis, and qualification still records it as failed.)

## Artifacts

Every output directory, its new parents and every artifact are readable only by
the owner. Artifacts include the exact request, source fingerprint, provider
response and usage, extracted output and Babel's usual inspection evidence.
Only a provider-confirmed complete response enters Babel processing.
Anthropic and Codex stream to `response.sse` and keep any partial output
on cancellation. There is no client-imposed time limit.

- Streaming runs append to `transport-diagnostics.ndjson` with five-second
  checkpoints, provider and request IDs, HTTP/TLS lifecycle events, known
  socket-error codes, cancellation and local runner failures. It survives a
  killed runner. It excludes credentials, cookies, socket addresses and arbitrary
  error messages. A remote socket closure identifies a transport failure, but
  naming the responsible backend needs its logs and the captured IDs.
- An interruption stays a failed transport observation; no replacement request
  or invented usage is added.
- Receipts record a hypothetical API cost in USD from dated, sourced Standard
  global rates, with provider-specific cache accounting (reasoning is already in
  output tokens). Missing usage or unverified rates (including Gemini) stay
  unpriced. Missing cache details give a range. Retained estimates keep their
  pricing date when rates change. Codex estimates show what the API would
  have cost. For API runs, check the provider’s billing dashboard for charges.

The runners work from a local or private remote checkout with Node 24 and
`npm ci`; they do not provision a machine or copy a login.
