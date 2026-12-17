# Docker Deployment Guide

This directory contains the Docker build definitions, Nginx reverse-proxy configuration, and Docker-tailored config template used by the root [`docker-compose.yml`](../docker-compose.yml).

## Files

| File | Purpose |
| --- | --- |
| `backend.Dockerfile` | Multi-stage Node.js production build for `ai-model`, `preprocessing`, `orchestrator`, and `webui-backend` |
| `frontend.Dockerfile` | Static Vite production build of `webui-frontend` served via Nginx |
| `nginx.conf` | SPA fallback routing and reverse-proxy rules for `/api` and SSE streams |
| `config/QQLore_config.docker.example.json` | Pre-wired configuration template targeting container hostnames (`mongo`, `ai-model`, `host.docker.internal`) |

## Quick Start

Run all commands from the **repository root**:

```bash
# 1. Create local Docker config from template
cp docker/config/QQLore_config.docker.example.json docker/config/QQLore_config.json

# 2. Configure your LLM API key (ai.models.<name>.apiKey & ai.defaultModelConfig.apiKey)

# 3. Launch all containerized services
docker compose up -d
```

- **WebUI (Nginx)**: [`http://localhost:8080`](http://localhost:8080)
- **Backend API**: [`http://localhost:3002`](http://localhost:3002)

### Optional Bundled Ollama

To run `bge-m3` inside Docker instead of using host Ollama:

```bash
docker compose --profile ollama up -d
docker exec -it QQLore-ollama ollama pull bge-m3
```

Then update `ai.embedding.ollamaBaseURL` in `docker/config/QQLore_config.json` to `http://ollama:11434`.

## Bridging Host-Only `data-provider`

Because QQNT local database ingestion requires access to the host desktop database and platform-specific SQLite VFS extensions (`.dll` / `.dylib`), `data-provider` runs on the host machine and connects to the containerized MongoDB instance:

```powershell
$env:QQLore_CONFIG_PATH="D:\path\to\QQLore\docker\config\QQLore_config.json"
$env:QQLore_MONGODB_URL="mongodb://localhost:27017/QQLore"
pnpm --filter data-provider dev
```

For the complete container port table and volume persistence layout, see the root [README](../README.md#docker-deployment).
