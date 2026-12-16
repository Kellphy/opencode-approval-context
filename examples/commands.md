# Command examples

These are the strings the agent submits, including the comments. Use a shell that treats `#` as a comment. The plugin reads the strings when OpenCode asks permission; pasting them into a terminal runs the commands directly.

## Inspect the working tree

```sh
git status --short
# [READ] [Once]
# [What] Lists changed and untracked files.
# [Why] Identifies your edits before I change the parser.
```

## Check a fix

```sh
npm test
# [RUN] [Once]
# [What] Runs the test suite.
# [Why] Checks the parser fix.
```

## Create a directory in PowerShell

```powershell
New-Item -ItemType Directory -Path ./fixtures
# [CREATE] [Once]
# [What] Creates the fixtures folder.
# [Why] Gives the parser examples a home outside the source tree.
```

## Compare two incomplete requests

```sh
git diff --stat
# [READ]
```

This shows `[READ] [advice missing]`. A recognized label is enough to show a banner.

```sh
git diff --stat
```

This shows `⚠ This command has no explanation comment. Consider Reject and ask why.` by default. The plugin doesn't reuse the previous explanation.

[Configure the parser and colors](../docs/configuration.md) · [Quick start](../README.md#quick-start)
