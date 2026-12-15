# RecallOS — Agent Memory on SubQ Savant

**The whole history. One context. Zero chunking.**

Agents forget because memory systems chop history into chunks and retrieve fragments. RecallOS loads an agent's *entire* history — decisions, commitments, customer facts, reversals — into SubQ Savant's 4M-token context in a single request and reasons over all of it at once.

## What it does
- **Ask anything across time** — "What is our current pricing and what changed?" with entry citations
- **Contradiction radar** — superseded decisions and broken commitments surfaced automatically
- **Commitment ledger + handoff brief** — a new agent/human inherits full context in one brief
- **Timeline** — every decision in order, nothing summarized away
- **Ingest** — append memories live; they join the same whole-history context

## How Savant is used
`lib/savant.mjs` calls the OpenAI-compatible Responses API at `https://api.subq.ai/v1/responses`, model `subq-savant-1.4`, sending the complete corpus + task in one request (see `buildSavantPrompt`). This only works because Savant reads up to 4M tokens in one request — a short-context model with RAG cannot see a September decision and its December reversal simultaneously.

Live: https://recallos-ten.vercel.app

## Run
```bash
npm test
SUBQ_API_KEY=... npm start   # live Savant
npm start                     # demo mode: local extractive engine, clearly labelled
```
Get a key at https://console.subq.ai/api-keys. Live-verified Dec 15, 2026: whole-history ask returned the $29→$19 pricing reversal with citations [m001]/[m003] from subq-savant-1.4 (~25s).

## Honesty
Seed data is synthetic. Without a key, answers come from a local keyword engine labelled `local-demo` in every response — never presented as Savant output.
