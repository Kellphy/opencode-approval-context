# Troubleshooting

## No prompt appeared

The plugin adds context when OpenCode asks for permission. A command that is already allowed may run without asking. Typing a command into your own shell also bypasses the TUI. Try an agent command that normally prompts under your current settings.

In `autoaccept` mode, OpenCode v2.5.1 filters non-required requests out of the prompt queue. The plugin counts all cached requests, so a banner may appear briefly without a prompt or stay hidden while OpenCode automatically answers another request.

## The prompt appeared, but there's no banner

- **Several requests pending?** The plugin hides the banner until one remains, including requests from descendant sessions when viewing the root. Check the [queue rules](architecture.md).
- **No linked command?** File edits, forms and other requests without a string `command` on the exact source tool get no banner or warning. A missing source message also keeps the banner hidden.
- **Not a shell command?** Another tool with a string `command` shows a banner only when its command carries a recognized header. The missing-comment warning is reserved for OpenCode's `shell` tool.
- **Single shell request?** Check the [installation tree](installation.md). `./local/approval-context/package.json` must be reachable relative to your global `cli.json`. Look for an extra archive directory, an incorrect config home or an entry pointing straight at `src/tui.tsx`. Check for duplicate entries and plugin disable rules.
- **Only unlabelled requests are blank?** Check whether `warnOnMissing` is `false`.

## “This command has no explanation comment. Consider Reject and ask why.”

The plugin found a shell command but no recognized label. Check the submitted **command string** for a trailing `# [READ] [Once]` or another known header. An explanation written only in chat won't appear. Compare the command with [these examples](../examples/commands.md). Make sure your agent is using a shell that supports `#` comments.

## Advice or colors look wrong

`[advice missing]` means the label matched without `Once` or `Always`. Check spelling, capitalization and brackets. Use [six-digit hex colors](configuration.md); invalid values keep the defaults. OpenCode's native preview may truncate the command independently of the banner.

## Still stuck?

Check the [OpenCode troubleshooting guide](https://opencode.ai/docs/troubleshooting). For a plugin issue, [report a bug](https://github.com/Kellphy/opencode-approval-context/issues/new?template=bug-report.yml) with a minimal, sanitized command. For sensitive reports, use the [security policy](../SECURITY.md).
