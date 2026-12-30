# MCP 跨机接入

Telior 内置标准 **MCP（Model Context Protocol）** 服务，让 Claude Code、Codex、OpenCode、Cursor 等 AI 客户端安全地观测和操作已授权的主力电脑会话。

## 先检查 CLI 能力

```bash
telior capabilities --json
```

## `mcpServers` stdio 配置

在支持 `mcpServers` 配置的客户端中加入以下条目，并将 `/path/to/telior` 替换为本机可执行文件的完整路径：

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

## HTTP 端点与架构边界

- **本地 MCP HTTP 服务**：默认监听 `http://127.0.0.1:38490/mcp`，适合 TypeScript / Python SDK 调用。
- **主机守护进程**：真实屏幕采集、无障碍树（Accessibility / UIA）读取与 GUI 输入通过本机 Telior Host (`http://127.0.0.1:21199`，`0600` 本地令牌) 执行。
- **跨机发现（`0x06 McpBridge`）**：已建立的端到端加密远控桌面会话（macOS 与免驱 Windows 主机）自动通过 `0x06 StreamChannel::McpBridge` 暴露，无需额外开放端口或配置 SSH 隧道。

## 安全门禁与人工接管（`423 Locked`）

- 只读会话拒绝任何写入与输入请求。
- 操作按风险分为 **L0（只读）**、**L1（受控操作）** 与 **L2（高风险操作，需显式确认）**。
- 在 Mac 主机上人工接管或触发锁定时，服务立即返回 **`423 Locked`** 并阻断后续写入；须等待电脑端重新授权后方可恢复。
