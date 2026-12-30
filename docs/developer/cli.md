# CLI 命令行指南

`telior` CLI 让你在终端里查找主力电脑上的 AI 会话、查看实时输出、补充指令或请求中断任务。全部七条命令都内置 `--demo` 离线演示模式，无需连网或启动真实主机即可安全试用。

## 验证安装

```bash
telior --help
telior capabilities --json
```

## 七条核心命令（离线 `--demo`）

```bash
# 1. 列出已连接的电脑
telior --demo devices

# 2. 扫描并区分已安装与运行中的 AI 工具
telior --demo apps --refresh

# 3. 按工具筛选会话并获取 SESSION ID
telior --demo sessions --agent codex

# 4. 读取会话最近 10 行输出（支持 1 到 5000）
telior --demo read sess_agy_04 --lines 10

# 5. 跟踪任务状态变化（去掉 --max-events 1 可持续监听）
telior --demo watch sess_codex_03 --max-events 1

# 6. 给允许输入的会话补充一条指令
telior --demo send sess_claude_01 "Summarize the results"

# 7. 请求中断受管任务（遇到 423 锁定时交由主机人工处理）
telior --demo stop sess_claude_01 --reason review
```

::: tip 输出格式
加上 `--json` 可让脚本直接解析结构化结果。`watch --json` 会按行输出独立 JSON 事件。
:::

## 跟进一次真实任务

确认目标电脑已连接并授权后，去掉 `--demo` 即可操作真实会话：

```bash
# 检查在线设备与运行中的 Codex 会话
telior devices
telior sessions --agent codex --state working

# 筛选等待回复的会话（适合脚本轮询）
telior sessions --state needs_reply --json

# 用上一步获取的 SESSION_ID 读取并持续监听
telior read SESSION_ID --lines 20
telior watch SESSION_ID --interval-ms 2000
```

按 `Ctrl+C` 只会退出本地监听，不会中断远端正在运行的任务。
