# Contributing to QQLore

Thank you for your interest in contributing to **QQLore**! Whether you are fixing a bug, improving retrieval quality, adding a new data connector, or refining documentation, your contributions are warmly welcomed.

## Architecture Principles

QQLore is structured as a **pnpm TypeScript monorepo** of independent microservices under `applications/` plus shared infrastructure under `common/`:

1. **Strict Package Isolation**: Services under `applications/*` must never import directly from one another. Shared contracts, DI containers, configuration schemas, database services, and RPC definitions live in `common/`. Inter-service calls use `tRPC` or MongoDB-backed `Agenda` jobs.
2. **Self-Contained Frontend**: `applications/webui-frontend` is completely isolated and must not import from `common/`. It communicates exclusively with `webui-backend` over HTTP/REST and SSE.
3. **Root-Only Dependency Management**: Always use `pnpm` (never `npm`). To add a dependency, edit the target package's `package.json` and run `pnpm install` from the **repository root**. Never run `pnpm install` inside a sub-package directory.
4. **Dependency Injection & Validation**: Services in `common/services` and microservice internals are wired via `TSyringe`. All HTTP routes in `webui-backend` must validate inputs using Zod schemas under `applications/webui-backend/src/schemas`.
5. **Explicit Barrel Imports**: Due to the ESM/TypeScript build pipeline, do not omit `index` when importing directory entry points (e.g., use `../contracts/report/index`, never `../contracts/report` or `../contracts/report/index.ts`).
6. **Uniform Time Representation**: All numeric timestamps across the codebase use standard **UNIX millisecond timestamps**.

## Setting Up Your Local Environment

1. Fork and clone the repository:

    ```bash
    git clone https://github.com/<your-username>/QQLore.git
    cd QQLore
    ```

2. Ensure you have **Node.js `>= 20.0.0`** (see `.nvmrc`; Node 22 LTS is recommended on Windows if native SQLite builds require compilation), **pnpm `10.15.0`**, **MongoDB `>= 7.0`**, and **Ollama** (`ollama pull bge-m3`).
3. Install dependencies from the repository root:

    ```bash
    pnpm install
    ```

4. Copy the example configuration and configure your local settings:

    ```bash
    cp QQLore_config.example.json QQLore_config.json
    ```

5. Start the relevant service group:

    ```bash
    # Full stack
    pnpm dev:all

    # WebUI + AI Model only (no local QQNT database required)
    pnpm dev:webui
    ```

## Development & Verification Workflow

1. Create a descriptive branch from `main`:

    ```bash
    git checkout -b feat/your-feature-name
    ```

2. Keep changes focused and clean: remove unused code, stale docs, obsolete mocks, and temporary debug logs.
3. Before opening a Pull Request, build `common` and verify TypeScript compilation across modified packages:

    ```bash
    pnpm run build
    # Inside each modified package:
    npx tsc --noEmit
    ```

4. Run relevant unit or integration tests if your changes affect tested modules.
5. Update affected documentation (`README.md`, sub-package `README.md`, or `docs/`) when adding features, env vars, or endpoints.

## Commit Message Convention

This repository enforces [Conventional Commits](https://www.conventionalcommits.org/) via `commitlint` and `husky`:

```text
<type>(<scope>): <concise summary>
```

Common types: `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `chore`, `ci`.

Examples:

- `feat(ai-model): add corrective query rewrite fallback for empty recall`
- `fix(webui-backend): handle client abort signal cleanly in agent SSE stream`
- `docs(readme): document Docker host-only data-provider bridge`

## Pull Request Process

1. Open a Pull Request against `main` and fill out the PR template completely.
2. Clearly explain **what** changed, **why** it is needed, and **how** you verified it.
3. Keep PRs reasonably scoped so reviewers can provide thorough, fast feedback.
4. For major architectural changes (e.g., new storage backends, new IM providers, or breaking schema changes), please open an Issue first to align on the design.

## Community & Conduct

All contributors are expected to follow our [Code of Conduct](./CODE_OF_CONDUCT.md). For security-related issues, please follow our [Security Policy](./SECURITY.md) instead of opening a public issue.
