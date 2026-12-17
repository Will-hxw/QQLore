# `@qqlore/webui-forwarder` — Public Preview Tunnel Utility

Optional development utility for exposing a local QQLore WebUI instance over an `ngrok` tunnel for mobile testing or temporary external demonstrations.

## Usage Recommendations

- **Preferred workflow**: Run `pnpm dev:public-preview` from the **repository root**. It builds the frontend production bundle and serves static assets before opening an ngrok tunnel, avoiding heavy Vite module waterfall requests over public networks.
- **Legacy debug mode**: `pnpm dev:forwarder` (or `pnpm run dev` inside this directory) targets the Vite dev server (`127.0.0.1:3011`) by default.

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `QQLore_PUBLIC_TUNNEL_TARGET_HOST` | `127.0.0.1` | Target local host to forward |
| `QQLore_PUBLIC_TUNNEL_TARGET_PORT` | `3011` | Target local port (set to `3012` for static preview) |
| `QQLore_NGROK_BIN` | — | Custom ngrok binary path (falls back to repo dependency, then `PATH`) |

If an active local ngrok inspector tunnel already points to the same host and port, the public tunnel script reuses the existing endpoint to prevent `ERR_NGROK_334` conflicts.

## Development Commands

```bash
# Build
pnpm run build

# Start forwarder
pnpm run dev
```

```powershell
# PowerShell: forward to the static public-preview port
$env:QQLore_PUBLIC_TUNNEL_TARGET_PORT="3012"; pnpm run dev
```

## Security Notice

- Intended strictly for temporary personal demos and development testing—do **not** expose unauthenticated local instances in production.
- Requires a valid `ngrok` account and auth token.
