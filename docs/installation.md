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

Get [v1.0.1 from GitHub](https://github.com/Kellphy/opencode-approval-context/releases/tag/v1.0.1) and choose **Source code (zip)**. The smaller `opencode-approval-context-1.0.1.tgz` also works. Both archives include the plugin, illustrations, guides and examples. If your archive viewer can't follow local links, [read the v1.0.1 README on GitHub](https://github.com/Kellphy/opencode-approval-context/blob/v1.0.1/README.md).

**Check the download before extracting it.** The `.tgz` is the file you can verify; GitHub generates the source ZIP on demand and publishes no checksum for it. Compute the tarball's SHA-256:

| Platform | Command |
| --- | --- |
| Windows (PowerShell) | `(Get-FileHash .\opencode-approval-context-1.0.1.tgz -Algorithm SHA256).Hash` |
| macOS | `shasum -a 256 opencode-approval-context-1.0.1.tgz` |
| Linux | `sha256sum opencode-approval-context-1.0.1.tgz` |

Compare it with the `sha256:` digest GitHub records for that release file (case doesn't matter): `gh release view v1.0.1 --repo Kellphy/opencode-approval-context --json assets --jq '.assets[].digest'`. From v1.0.1 on, releases also carry signed build provenance; with the [GitHub CLI](https://cli.github.com/) run `gh attestation verify opencode-approval-context-1.0.1.tgz --repo Kellphy/opencode-approval-context`. For reference, v1.0.0's tarball is `287020e9256d0fc324ab8ca632e55fb71dbaffc21e8f9b143e757ee50864c622` and has no provenance. Don't install a file that fails either check.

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
