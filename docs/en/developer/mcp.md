# MCP Bridge Setup

Telior ships a native **Model Context Protocol (MCP)** server so clients such as Claude Code, Codex, OpenCode, and Cursor can safely observe and control authorized computer sessions.

## Check CLI capabilities

```bash
telior capabilities --json
```

## `mcpServers` stdio configuration

Merge the `telior` entry into your MCP client config, replacing `/path/to/telior` with the full executable path on your machine:

```json
{
  "mcpServers": {
    "telior": {
      "command": "/path/to/telior",
      "args": [
        "mcp",
        "serve",
        "--profile",
        "agent",
        "--stdio",
        "--loopback-url",
        "http://127.0.0.1:21199"
      ]
    }
  }
}
```

## HTTP endpoint & host boundary

- **Local MCP HTTP server**: defaults to `http://127.0.0.1:38490/mcp`, recommended for TypeScript and Python SDK clients.
- **Host runtime daemon**: real screen capture, Accessibility / UIA inspection, and GUI input run through the local Telior Host (`http://127.0.0.1:21199`, `0600` bearer token).
- **Cross-machine discovery (`0x06 McpBridge`)**: active E2EE desktop sessions (macOS and driverless Windows hosts) appear automatically over `0x06 StreamChannel::McpBridge` with no extra ports or SSH tunnels.

## Safety tiers & `423 Locked` manual takeover

- Read-only sessions block all input and write requests.
- Actions follow three tiers: **L0 (read-only)**, **L1 (controlled)**, and **L2 (high-risk confirmation)**.
- Manual takeover or host lock on Mac immediately returns **`423 Locked`** and halts writes until the host explicitly grants control again.
