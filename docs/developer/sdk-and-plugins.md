# SDK 与插件生态

为了同时满足开发者集成与编排工具用户直接侧载的需求，Telior 将命令行、SDK 和插件按独立职责拆分维护：

## 模块分工

| 模块 | 职责 | 适用对象 |
| --- | --- | --- |
| `telior-cli` | 开源 CLI（7 条指令）、MCP 服务与离线 `--demo` 桥接 | 终端用户、脚本与 MCP 客户端 |
| `telior-sdk` | 零依赖 TypeScript 与 Python 客户端 SDK | 第三方工具与自动化开发者 |
| `telior-plugins` | Claude Code 侧载插件、通用 MCP、Codex 本地插件市场与 TOML 配置 | 编排工具与 ADE 用户 |

## SDK 连接要点

使用 TypeScript 或 Python SDK 调用 `telior_observe` / `telior_act` 时，请将地址指向 **`telior-mcp --http` 服务**（默认 `http://127.0.0.1:38490/mcp`），而非直接访问 Host 守护端口。

## 插件侧载边界

- 跨平台侧载压缩包默认仅包含安全的只读演示配置；将本地 CLI 二进制打包进配置的操作仅在用户本机执行。
- 连接指定电脑进行应用操作（如视频剪辑等桌面软件控制）时，请确认目标主机已授予相应系统辅助功能与屏幕录制权限，并始终保留主机端一键人工接管能力。
