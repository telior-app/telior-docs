# SDK & Plugins

Telior separates CLI/MCP, developer SDKs, and sideload plugins into focused repositories so developers can embed Telior cleanly while orchestration users can install plugins directly.

## Component layout

| Repository | Responsibility | Audience |
| --- | --- | --- |
| `telior-cli` | Open-source CLI (7 commands), MCP server, and offline `--demo` bridge | Terminal users, scripts, MCP clients |
| `telior-sdk` | Zero-dependency TypeScript and Python client SDKs | Third-party & automation developers |
| `telior-plugins` | Claude Code sideload plugins, generic MCP, Codex local plugin marketplace, and TOML configs | Orchestration & ADE users |

## SDK endpoint guidance

When calling `telior_observe` or `telior_act` from the TypeScript or Python SDK, always connect to **`telior-mcp --http`** (default `http://127.0.0.1:38490/mcp`), not directly to the raw Host daemon port.

## Sideload safety boundary

- Cross-platform plugin archives bundle safe read-only demo configurations only; optional `--bundle-cli` packaging stays strictly local.
- When automating desktop apps (such as video editing workflows on a specific computer), ensure the host grants the required Screen Recording and Accessibility permissions and retains instant local takeover.
