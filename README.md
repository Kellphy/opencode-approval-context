# OpenCode Approval Context

**Know before you approve.** See what a command does and why the agent needs it, right above the OpenCode V2 terminal prompt.

[![Version 1.0.1](assets/version.svg)](CHANGELOG.md) [![MIT license](assets/license.svg)](LICENSE)

[Quick start](#quick-start) · [GitHub README](https://github.com/Kellphy/opencode-approval-context/blob/v1.0.1/README.md "Open the v1.0.1 README online from a downloaded archive")

![Screenshot of OpenCode in a terminal: above the “Permission required” box for winget --version, a blue banner reads “▶ [READ] [Once]”, “▶ [What] Shows the installed winget version.” and “▶ [Why] Read-only check that winget is available.”](assets/screenshot-read.png)

*Real screenshot, OpenCode 2.5.1.* The agent supplies the blue lines as comments at the end of the command:

```sh
winget --version
# [READ] [Once]
# [What] Shows the installed winget version.
# [Why] Read-only check that winget is available.
```

**Without those comments**, the same command gets a red warning: “This command has no explanation comment. Consider Reject and ask why.”

![Screenshot: for winget --version without comment lines, a red line reads “This command has no explanation comment. Consider Reject and ask why.” above the “Permission required” box.](assets/screenshot-warning.png)

Each label has its own colour, so riskier requests stand out:

![Screenshot: a yellow banner “▶ [MODIFY] [Once]”, “▶ [What] Discards the unsaved line in notes.txt.”, “▶ [Why] Brings the draft back to its last saved version.” above the permission box for git restore notes.txt.](assets/screenshot-modify.png)

![Screenshot: a red banner “▶ [SEND] [Once]”, “▶ [What] Sends one HEAD request to example.com.”, “▶ [Why] Checks that the site is reachable.” above the permission box for curl.exe -sI https://example.com.](assets/screenshot-send.png)

## Quick start

### 1. Load the plugin

Download the [v1.0.1 source ZIP](https://github.com/Kellphy/opencode-approval-context/archive/refs/tags/v1.0.1.zip). Extract it and move the folder containing `package.json` to `~/.config/opencode/local/approval-context`. To verify the download first, take the release's `.tgz` instead and [check its SHA-256](docs/installation.md#1-load-the-local-package).

In `~/.config/opencode/cli.json`, add the path to `plugins`, or use this for a new file:

```json
{
  "$schema":
    "https://opencode.ai/v2/cli.json",
  "plugins": ["./local/approval-context"]
}
```

If you set `XDG_CONFIG_HOME`, use that in place of `~/.config`. [Windows, macOS and Linux setup](docs/installation.md) · [Example cli.json](examples/cli.json)

### 2. Teach the agent

Add this rule to your project or global [OpenCode instructions](https://opencode.ai/docs/rules):

> For shell commands that may need approval, append three `#` comment lines to the command itself: `# [LABEL] [Once]`, `# [What]` followed by the action, and `# [Why]` followed by the reason. Replace `LABEL` with READ, RUN, CREATE, MODIFY, DELETE, INSTALL, or SEND. Use this format only in shells that support `#` comments.

**Try it:** Ask the agent to run `git status --short` with an explanation. If OpenCode asks permission, look for `[READ] [Once]` and the reason above the prompt. You can reject the request after inspecting it.

## Reading the banner

| Label | What the agent proposes | Color |
| --- | --- | --- |
| `READ` | Inspect data | Blue |
| `RUN` | Run a check or test | Blue |
| `CREATE` | Add a file or folder | Green |
| `MODIFY` | Change existing data | Yellow |
| `DELETE` | Remove data | Red |
| `INSTALL` | Install or update software | Red |
| `SEND` | Send data elsewhere | Red |

**Read the command before deciding.** Labels, explanations and `[Once]` or `[Always]` are the agent's suggestions. They can be wrong. The plugin never grants permission or changes the native preview, including its truncation.

- Use a shell that supports `#` comments, such as Bash, Zsh or PowerShell. `cmd.exe` doesn't.
- The banner needs one pending permission linked to a command. With several pending requests, it stays hidden until just one remains. Without a linked command, even the warning stays hidden.
- No chat inference, model calls, network requests, telemetry or command history from the plugin.

## Guides

[Customize labels and warnings](docs/configuration.md) · [Command examples](examples/commands.md) · [Troubleshooting](docs/troubleshooting.md)

[How it works](docs/architecture.md) · [Roadmap](docs/roadmap.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

Independent [OpenCode TUI plugin](https://opencode.ai/docs/build/plugins/cli) for the shell-command case of [upstream request #47889](https://github.com/anomalyco/opencode/issues/47889#issuecomment-6160457358), closed as not planned.

[Changelog](CHANGELOG.md) · [MIT license](LICENSE) · [Project on GitHub](https://github.com/Kellphy/opencode-approval-context)
