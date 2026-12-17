# `@qqlore/db-cli` — Database Maintenance CLI

Interactive command-line utility built with `inquirer` for inspecting, migrating, and querying QQLore's shared local databases.

## Capabilities

- **Execute SQL (`ExecSQL`)** — Run ad-hoc SQL queries against the shared database.
- **Migrate Database (`MigrateDB`)** — Apply schema migrations safely.
- **Inspect Configuration (`PrintCurrentConfig`)** — Print the active schema-validated runtime configuration.
- **Seek QQ Number (`SeekQQNumber`)** — Look up specific QQ account records across ingested message history.

## Directory Structure

```text
src/
├── applications/
│   ├── ExecSQL.ts
│   ├── MigrateDB.ts
│   ├── PrintCurrentConfig.ts
│   └── SeekQQNumber.ts
├── contracts/             # CLI command contracts
└── index.ts               # Interactive menu entry point
```

## Usage

```bash
# Build
pnpm run build

# Launch interactive CLI
node dist/index.js
```

## Architecture Notes

- Reuses shared database and configuration services from `common/`.
- Manage dependencies strictly from the monorepo root via `pnpm install`.
