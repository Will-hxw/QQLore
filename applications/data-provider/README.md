# `@qqlore/data-provider` — Instant Messaging Ingestion Service

Host-side data ingestion microservice responsible for decrypting, decoding, and normalizing local QQNT desktop databases into QQLore's unified `RawChatMessage` and media metadata model.

## Responsibilities

- **Encrypted Local DB Access** — Reads QQNT `nt_msg.db` and auxiliary media/file databases using platform-specific SQLite/SQLCipher VFS extensions (`win_x86` `.dll` / `mac_arm64` `.dylib`).
- **Recursive Protobuf Decoding** — Parses text, emojis, images, audio, group files, videos, app/XML cards, reply chains (`replyMsgSeq` &rarr; `quotedMsgId`), and recursively unpacked forwarded threads.
- **Incremental Sync & Reconciliation** — Performs overlap-safe incremental timestamp sync alongside cursor-based `sourceReconcile` historical backfill with transactional, idempotent upserts.
- **Provider Abstraction** — Exposes a unified `IIMProvider` contract designed for extensibility to additional instant-messaging connectors.

## Platform Support

| Platform | VFS Extension | Status |
| --- | --- | --- |
| Windows x86_64 | `assets/sqlite_vfs_plugins/win_x86/sqlite_ext_ntqq_db.dll` | Supported |
| macOS Apple Silicon | `assets/sqlite_vfs_plugins/mac_arm64/libsqlite_ext_ntqq_db.dylib` | Supported |
| Linux / Docker | — | Host-only (cannot run inside container) |

## Directory Structure

```text
src/
├── di/                    # TSyringe dependency injection setup
├── providers/
│   ├── contracts/         # Unified IIMProvider interface
│   └── QQProvider/        # QQNT database reader & recursive Protobuf parsers
│       ├── @types/
│       ├── contracts/
│       ├── formatters/
│       ├── parsers/
│       └── policies/
└── tasks/                 # Agenda ingestion jobs (ProvideDataTask)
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

- Must run on the host OS when using Docker Compose (`pnpm --filter data-provider dev` with `QQLore_MONGODB_URL=mongodb://localhost:27017/QQLore`).
- Consumes shared database and config services from `common/` via `TSyringe`.
- See the root [README](../../README.md) for database key setup and configuration details.
