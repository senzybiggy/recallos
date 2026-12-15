# RecallOS — Agent Memory on SubQ Savant

**Live demo:** https://recallos-ten.vercel.app

Your agent's entire history in one 4M-token context. No chunking. No RAG. No forgetting.

RecallOS gives AI agents durable, exact recall over their whole history — conversations, tool calls, decisions, documents, and mistakes — by keeping it all in a single SubQ Savant context instead of retrieving fragments from a vector store. Ask about any event, decision, or commitment from months ago and get the exact answer with a citation to the source record.

## Why it needs a 4M-token context

- **Exact recall, not similarity search** — the model sees the full record, so answers cite the actual event instead of the nearest chunk.
- **Cross-event reasoning** — patterns, contradictions, and superseded decisions are visible across the entire history at once.
- **No retrieval pipeline** — no embeddings, chunking, reranking, or index maintenance; the history is the memory.

## What's in this repo

- `recallos-repo-pack.zip` — the RecallOS submission pack (source and project files).

## Built with

- SubQ Savant (4M-token context) via Subquadratic
- Built for the Subquadratic Contextmaxxing Competition — #BuiltWithSavant
