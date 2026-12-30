# CLI Guide

The `telior` CLI lets you discover AI sessions on your main computer, stream output, send follow-up instructions, or interrupt managed tasks from any terminal. All seven commands include offline `--demo` mode so you can try them safely with zero side effects.

## Verify installation

```bash
telior --help
telior capabilities --json
```

## Seven core commands (`--demo` offline mode)

```bash
# 1. List connected computers
telior --demo devices

# 2. Scan installed vs. running AI tools
telior --demo apps --refresh

# 3. Filter sessions and copy a SESSION ID
telior --demo sessions --agent codex

# 4. Read the last 10 lines (supports 1 to 5,000)
telior --demo read sess_agy_04 --lines 10

# 5. Follow task progress (omit --max-events 1 to stream continuously)
telior --demo watch sess_codex_03 --max-events 1

# 6. Send a follow-up prompt to a writable session
telior --demo send sess_claude_01 "Summarize the results"

# 7. Request task interruption (423 locks defer to the human at the host)
telior --demo stop sess_claude_01 --reason review
```

::: tip Structured output
Pass `--json` to parse results in scripts. `watch --json` emits one JSON event per line.
:::

## Follow a live task

With your target computer connected and authorized, omit `--demo`:

```bash
# Check online hosts and running Codex sessions
telior devices
telior sessions --agent codex --state working

# Filter sessions waiting for input
telior sessions --state needs_reply --json

# Replace SESSION_ID with the ID returned above
telior read SESSION_ID --lines 20
telior watch SESSION_ID --interval-ms 2000
```

Pressing `Ctrl+C` stops the local watcher while leaving the remote task running.
