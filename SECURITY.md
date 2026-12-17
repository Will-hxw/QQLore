# Security Policy

QQLore processes private instant-messaging histories, local encryption keys, and LLM API credentials. We take security and data privacy seriously and appreciate responsible disclosures from the community.

## Supported Versions

| Version | Supported |
| --- | --- |
| `1.x` (`main`) | Yes |
| `< 1.0` | No |

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, please report them privately using GitHub Security Advisories:

- Open a private report at: [`https://github.com/Will-hxw/QQLore/security/advisories/new`](https://github.com/Will-hxw/QQLore/security/advisories/new)

When submitting a report, please include as much of the following as possible:

- Affected package or microservice (e.g., `ai-model`, `webui-backend`, `data-provider`, `common`)
- A clear description of the vulnerability and potential security impact
- Step-by-step reproduction instructions or a minimal proof of concept
- Any suggested mitigations or patches

### Disclosure Process

1. We aim to acknowledge receipt of your report within **72 hours**.
2. We will investigate, validate the impact, and work on a fix in a private branch.
3. Once a fix is ready, we will coordinate disclosure and credit the reporter (unless anonymity is requested).

## Security Boundaries & Best Practices

When deploying or developing QQLore, please keep the following design boundaries in mind:

- **Credential Isolation**: Store LLM API keys, SMTP passwords, OCR/Vision keys, and local QQNT database decryption keys exclusively in git-ignored local config files (`QQLore_config.json`, `QQLore_config_override.json`) or environment variables. Never commit secrets to version control.
- **No Plaintext Secret Exposure**: High-sensitivity credentials must never be rendered in plaintext in the WebUI frontend or logged to stdout/log files.
- **Agent Read-Only SQL Guardrails**: The agent `sql_query` tool enforces `SELECT`-only prefix validation, dangerous keyword checks, and row limits, but is designed as a lightweight guardrail rather than a multi-tenant SQL sandbox. Do not expose unauthenticated QQLore instances directly to untrusted public networks.
- **Public Tunnel Caution**: `pnpm dev:public-preview` and `webui-forwarder` (ngrok) are intended strictly for temporary personal demos and testing, not production public hosting.
- **Input Validation**: All HTTP endpoints in `webui-backend` and RPC boundaries must validate incoming payloads via strict Zod schemas.
