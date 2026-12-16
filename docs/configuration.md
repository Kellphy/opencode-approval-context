# Configuration

The [simple setup](installation.md) uses the defaults below. To change them, replace the string entry in the global `cli.json` with a [plugin object](https://opencode.ai/docs/cli/plugins). Keep the same path and any other plugins.

```json
{
  "$schema": "https://opencode.ai/v2/cli.json",
  "plugins": [
    {
      "package": "./local/approval-context",
      "options": {
        "labels": {
          "RUN": "#89b4fa",
          "DEPLOY": "#ff8095"
        },
        "warnOnMissing": false
      }
    }
  ]
}
```

This changes the `RUN` color, adds `DEPLOY` and hides missing-comment warnings. To use the new label, add its meaning to the [rule in the quick start](../README.md#2-teach-the-agent) too.

## Defaults

| Labels | Color |
| --- | --- |
| `READ`, `RUN` | Blue `#7aa2f7` |
| `CREATE` | Green `#9ece6a` |
| `MODIFY` | Yellow `#e0af68` |
| `DELETE`, `INSTALL`, `SEND` | Red `#f7768e` |

- **`labels`** merges into these defaults. Names use uppercase `A`–`Z` only. Colors take `#` and six hexadecimal digits. Invalid entries are ignored; a bad override keeps the original color.
- **`warnOnMissing`** defaults to `true`. Only the boolean `false` hides the red warning for a linked command without a recognized header. The warning only appears for OpenCode's `shell` tool; other tools with a `command` get a banner only when the comments are present. The warning color is fixed at `#f7768e`.

## Comment format

```sh
npm test
# [RUN] [Once]
# [What] Runs the test suite.
# [Why] Checks the parser fix.
```

Put the block last so OpenCode's preview starts with the command. The parser looks for the first recognized header among trailing comments, then falls back to a header on the first nonblank line. A block between executable lines doesn't count. Blank lines are ignored. LF and CRLF both work.

`[RUN] [Once]` and `[Once] [RUN]` both work. Advice is optional and case-sensitive: `Once` or `Always`. Without it the banner shows `[advice missing]`. A known label alone is enough to display the header.

Up to two explanation lines appear **in order**: What, then Why. Text after the header tags counts as the first line. `[What]` and `[Why]` prefixes are optional and don't reorder the lines. The plugin never fills in an absent explanation from chat.

[More examples](../examples/commands.md) · [How requests are matched](architecture.md)
