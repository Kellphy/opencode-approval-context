# Installation

Use the **OpenCode V2 terminal** and a shell with `#` comments. The plugin targets the 2.5.1 TUI API. It runs on the machine displaying the terminal, even if your OpenCode server is elsewhere.

## 1. Load the local package

Find the directory containing your global [CLI settings](https://opencode.ai/docs/cli/config). Create it if needed.

| Platform | Default directory | Shell for the examples |
| --- | --- | --- |
| Windows | `%USERPROFILE%\.config\opencode` | PowerShell |
| macOS | `~/.config/opencode` | Zsh or Bash |
| Linux | `~/.config/opencode` | Bash |

On Windows, paste the path into File Explorer. On macOS, use Finder → Go → Go to Folder. On Linux, show hidden files to see `.config`. If `XDG_CONFIG_HOME` is set, use its `opencode` subdirectory instead. For a TUI running inside WSL, use the Linux path there.

Get [v1.0.0 from GitHub](https://github.com/Kellphy/opencode-approval-context/releases/tag/v1.0.0) and choose **Source code (zip)**. The smaller `opencode-approval-context-1.0.0.tgz` also works. Both archives include the plugin, illustrations, guides and examples. If your archive viewer can't follow local links, [read the v1.0.0 README on GitHub](https://github.com/Kellphy/opencode-approval-context/blob/v1.0.0/README.md).

Extract the archive. Inside the configuration directory, create `local` and move the extracted **folder containing `package.json`** into it. Rename that folder `approval-context`. Check the nesting:

```text
opencode/
├── cli.json
└── local/
    └── approval-context/
        ├── package.json
        └── src/
            └── tui.tsx
```

Add `"./local/approval-context"` to the `plugins` array in `cli.json`. Keep your other entries. If the file doesn't exist, copy [examples/cli.json](../examples/cli.json). The path starts at the directory containing `cli.json`. OpenCode resolves `./tui` from the package's `exports` map, so point to the **folder**, not the TSX file.

This is a [CLI-only plugin](https://opencode.ai/docs/cli/plugins). Use the global `cli.json`, not project settings or `opencode.json`. OpenCode loads the source directly. The Node and npm steps in [Contributing](../CONTRIBUTING.md) are for development.

## 2. Teach the agent

Copy the [rule in the quick start](../README.md#2-teach-the-agent) into your [OpenCode instructions](https://opencode.ai/docs/rules) for the project or for all projects. The comments must be part of the submitted command. See [command examples](../examples/commands.md) for the expected format.

Ask the agent: **“Run `git status --short` and include the three approval comments in the command.”** If this triggers a single permission request, expect a blue `[READ] [Once]` with What and Why. The native prompt remains usable. You don't need to approve it to check the banner. If the command already has permission, try the next command that normally asks. See [Troubleshooting](troubleshooting.md) if it doesn't look right.

## Update or remove

To update, replace the package folder with the new version at the same path. Compare the new agent instructions with your copy. To uninstall, remove the entry from `plugins`, remove the instructions you added and delete the package folder. Valid `cli.json` changes reload while the TUI is running.
