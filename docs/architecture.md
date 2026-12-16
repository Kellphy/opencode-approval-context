# How the banner finds its command

The package exports only `./tui`. [The entry point](../src/tui.tsx) registers `kellphy.approval-context` and prepends a reactive view to the [OpenCode `session.composer.top` slot](https://opencode.ai/docs/build/plugins/cli). The host owns the prompt, command preview, keyboard shortcuts and permission decision.

## One request, one source

1. [Collect pending permissions](../src/integration/permissions.ts) from the TUI's cached session data. A root session includes its descendants; a child uses only its own requests.
2. Require **exactly one** pending permission, counting even those without commands. [OpenCode can keep an earlier request on screen](https://github.com/anomalyco/opencode/blob/v2.5.1/packages/tui/src/routes/session/index.tsx#L230-L248). The slot identifies the session but not the pinned request. Picking the first command in a queue could put a valid explanation above the wrong prompt.
3. In the request's `sessionID`, look up `source.messageID`. In that assistant message, match the tool part with `source.id`. Only a string `state.input.command` qualifies. A custom tool can qualify too. Missing or mismatched data yields no banner. The tool part's `name` decides the missing-comment warning: only `shell` gets it.

When the queue changes, the view recomputes. A resolved request leaves no explanation behind.

## From string to plain text

[Configuration](../src/config.ts) merges valid user colors into [the defaults](../src/core/labels.ts). [The parser](../src/core/parser.ts) looks for the [comment format](configuration.md) in the command string. It doesn't run a shell or verify what the command does.

[The display model](../src/ui/colors.ts) selects the label color, substitutes `[advice missing]` when appropriate, and handles unrecognized headers separately from unlinked requests. It bounds each displayed line to 160 UTF-16 code units, including the prefix and any ellipsis. It replaces control characters, invisible format characters (such as zero-width spaces), bidirectional controls and Unicode line and paragraph separators in explanation text with spaces.

[The view](../src/ui/banner.tsx) renders the lines as plain text. The plugin doesn't request approvals, call a model, use the network or keep a command log. Its input is agent-authored, so verify the command itself.
