# `@qqlore/orchestrator` — Pipeline & Report Scheduler

Lightweight workflow coordinator that serializes QQLore's offline knowledge distillation pipeline and schedules periodic intelligence briefings via MongoDB-backed `Agenda` jobs.

## Responsibilities

- **Serialized Main Pipeline** — Coordinates incremental knowledge production in strict stage order, halting downstream stages on upstream failure to guarantee state consistency:
    1. `ProvideData` (`data-provider`)
    2. `ImageUnderstanding` (`ai-model`)
    3. `Preprocess` (`preprocessing`)
    4. `AudioTranscription` (`ai-model`)
    5. `AISummarize` (`ai-model`)
    6. `GenerateEmbedding` (`ai-model`)
    7. `InterestScore` (`ai-model`)
    8. `LLMInterestEvaluationAndNotification` (`ai-model`)
- **Independent Report Scheduling** — Triggers idempotent **Half-Daily**, rolling 7-day **Weekly**, and rolling 30-day **Monthly** report generation jobs based on user-configured schedules.

## Directory Structure

```text
src/
├── schedulers/
│   └── reportScheduler.ts # Periodic report trigger logic
└── index.ts               # Main pipeline loop & bootstrap entry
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

- Contains zero domain/ML business logic; interacts with worker services strictly through shared `Agenda` task contracts in `common/scheduler`.
- Uses job-ID polling, lock renewal (`job.touch()`), and bounded timeouts to ensure deterministic stage progression.
