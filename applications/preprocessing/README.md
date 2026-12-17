# `@qqlore/preprocessing` — Context Formatting & Session Slicing Service

Preprocessing microservice that transforms raw, fragmented instant-messaging rows into immutable, context-rich event sessions ready for structured topic distillation.

## Responsibilities

- **Stateful Session Slicing** — Groups chronologically ordered messages into stable `sessionId` boundaries using per-group configurable strategies:
    - **`AccumulativeSplitter`** — Accumulates messages up to a configurable character or message count budget (`charCount` / `messageCount`), persisting open session capacity in **LevelDB** across incremental runs.
    - **`TimeoutSplitter`** — Opens a new session whenever the inter-message gap strictly exceeds a configured inactivity threshold (default 30 minutes).
- **Sealed-Session Immutability** — Never appends new messages to a `sessionId` that has already entered the summarization lifecycle, preserving stable lineage for topics, embeddings, and report citations.
- **Contextual Message Formatting** — Builds `preProcessedContent` by combining sender identity, resolved reply-chain context (`quotedMsgId` or fallback payload), message body, and OCR/Vision or ASR text descriptions.
- **Incremental & Historical Backfill** — Processes both the active sliding window and configurable batches of unprocessed historical messages.

## Directory Structure

```text
src/
├── di/                    # TSyringe dependency injection setup
├── splitters/
│   ├── contracts/         # Session splitter interfaces
│   ├── AccumulativeSplitter.ts
│   └── TimeoutSplitter.ts
├── tasks/                 # Agenda preprocessing workers (PreprocessTask)
├── formatMsg.ts           # Context-aware message formatter
└── index.ts               # Service entry point
```

## Development Commands

```bash
# Build
pnpm run build

# Run in development mode
pnpm run dev

# Type check
npx tsc --noEmit
```

## Architecture Notes

- Depends on `common/` for shared database access, configuration, and Agenda job definitions via `TSyringe`.
- See the root [README](../../README.md) and [Technical Whitepaper](../../docs/QQLore核心技术架构与数据流.md) for mathematical definitions of both splitters.
