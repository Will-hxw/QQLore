# `@qqlore/common` — Shared Contracts & Infrastructure

Shared foundation package consumed by all backend microservices under `applications/*`. Enforces single-source-of-truth data contracts, schema-validated configuration, dependency injection tokens, database access services, and cross-process task scheduling.

> **Isolation Rule**: `applications/webui-frontend` is strictly self-contained and must **never** import from `common/`. Backend microservices may import from `common/` only and never directly from one another.

## Module Layout

```text
common/
├── contracts/        # Canonical TypeScript data contracts (data-provider, ai-model, report, ErrorReasons)
├── di/               # TSyringe root container setup and injection tokens
├── rpc/              # Shared tRPC router types and Zod I/O schemas (ai-model)
├── scheduler/        # MongoDB-backed Agenda instance factory, task definitions & job polling helpers
├── services/
│   ├── config/       # ConfigManagerService + strict cold-start Zod GlobalConfig schema
│   ├── console/      # Interactive console input helper
│   ├── database/     # SQLite WAL infra & access services (ImDb, AgcDb, InterestScore, Report, Agent, FTS)
│   └── email/        # Nodemailer SMTP delivery service for reports and interest alerts
└── util/             # Cross-cutting helpers (Logger, KVStore, TimeUtils, retryAsync, lifecycle, security)
```

## Key Engineering Conventions

- **Cold-Start Schema Validation**: `ConfigManagerService` validates the merged runtime configuration against [`GlobalConfig.ts`](./services/config/schemas/GlobalConfig.ts) on startup; downstream services rely on strongly typed, guaranteed config objects.
- **Dependency Injection**: Singleton services (configuration, database pools, email transport) are resolved through `TSyringe` rather than direct instantiation.
- **Explicit Barrel Imports**: Due to ESM compilation rules, always specify explicit `index` paths (e.g., `../contracts/report/index`, never `../contracts/report` or `.ts` extensions).
- **Uniform Timestamps**: Every numeric timestamp stored or exchanged through `common` contracts uses standard **UNIX milliseconds**.

## Build Verification

Always build `common` before running type checks or builds in dependent services:

```bash
pnpm exec tsc --build common/tsconfig.json
```
