# QQLore Documentation Hub

Welcome to the technical documentation for **QQLore** — an open-source, local-first Agentic Retrieval and three-tier knowledge synthesis engine for instant messaging.

## Core Architecture & Engineering Guides

| Document | Language | Description |
| --- | --- | --- |
| [Project Overview & Quick Start](../README.md) | English | Architecture summary, four-stage hybrid retrieval, corrective LangGraph agent, setup, Docker, and API reference |
| [中文主页文档](../README_zh.md) | 简体中文 | Full Chinese counterpart of the root README |
| [Technical Architecture & Dataflow Whitepaper](./QQLore核心技术架构与数据流.md) | 简体中文 | Source-level deep dive covering the `Message -> Event -> Topic` data model, session splitters, vector indexing, `scoreV1` interest math, periodic reports, RAG, LangGraph state machines, and exact implementation boundaries |
| [Public Roadmap](./ROADMAP.md) | English | Planned milestones across retrieval evaluation, storage adapters, IM connectors, and visualization |
| [Changelog](../CHANGELOG.md) | English | Versioned release history following Keep a Changelog |

## Package & Module Documentation

QQLore is organized as an isolated `pnpm` TypeScript monorepo. Each package maintains its own focused README:

| Package | Path | Responsibility |
| --- | --- | --- |
| **Shared Core** | [`common/README.md`](../common/README.md) | Data contracts, TSyringe DI container, Zod config schemas, tRPC definitions, Agenda scheduling, and DB services |
| **AI Model & Agent** | [`applications/ai-model/README.md`](../applications/ai-model/README.md) | Topic distillation, BGE-M3 indexing, RAG RPC, LangGraph corrective agent, interest scoring, reports, OCR/Vision & ASR |
| **Data Provider** | [`applications/data-provider/README.md`](../applications/data-provider/README.md) | Host-side QQNT encrypted DB reader (SQLCipher/VFS) and recursive Protobuf message parser |
| **Preprocessing** | [`applications/preprocessing/README.md`](../applications/preprocessing/README.md) | Stateful session splitters (`AccumulativeSplitter` / `TimeoutSplitter`) and reply-context formatting |
| **Orchestrator** | [`applications/orchestrator/README.md`](../applications/orchestrator/README.md) | Serialized 8-stage offline pipeline coordinator and independent periodic report scheduler |
| **WebUI Backend** | [`applications/webui-backend/README.md`](../applications/webui-backend/README.md) | Express 5 REST/SSE API gateway, Zod input validation, and visual config-panel endpoints |
| **WebUI Frontend** | [`applications/webui-frontend/README.md`](../applications/webui-frontend/README.md) | Self-contained React 18 + HeroUI + ECharts SPA for feeds, briefings, search, RAG, and streaming Agent chat |
| **WebUI Forwarder** | [`applications/webui-forwarder/README.md`](../applications/webui-forwarder/README.md) | Optional `ngrok` tunnel helper for remote/mobile preview |
| **DB CLI** | [`applications/db-cli/README.md`](../applications/db-cli/README.md) | Interactive database inspection, migration, and ad-hoc SQL utility |
| **Docker Deployment** | [`docker/README.md`](../docker/README.md) | Multi-service Compose topology, optional Ollama profile, persistent mounts, and host `data-provider` bridge |

## QQNT Local Database Reference

Community-verified reverse-engineering specifications for QQNT (`QQ 9.x+`) local SQLite/SQLCipher databases and Protobuf message formats (in Chinese):

- [QQNT Database Analysis Overview](./数据库分析文档/README.md)
- [01 — Database Decryption & Repair](./数据库分析文档/01-数据库解密与修复.md)
- [02 — `nt_msg.db` Core Messaging Schema](./数据库分析文档/02-nt_msg.db-核心聊天数据库.md)
- [03 — Protobuf Message Element Formats](./数据库分析文档/03-Protobuf消息格式.md)
- [04 — `profile_info.db` Contacts Schema](./数据库分析文档/04-profile_info.db-联系人信息.md)
- [05 — `group_info.db` Group Metadata Schema](./数据库分析文档/05-group_info.db-群聊信息.md)
- [06 — Auxiliary Databases (`files_in_chat.db`, `rich_media.db`, etc.)](./数据库分析文档/06-其他数据库.md)

## Governance & Community

- [Contributing Guide](../CONTRIBUTING.md) — Monorepo isolation rules, build verification, and Conventional Commits
- [Security Policy](../SECURITY.md) — Private vulnerability reporting via GitHub Security Advisories and security boundaries
- [Code of Conduct](../CODE_OF_CONDUCT.md) — Contributor Covenant v2.1
- [MIT License](../LICENSE)
