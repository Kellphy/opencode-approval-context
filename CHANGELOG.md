# Changelog

## Unreleased

- The README shows real OpenCode screenshots (READ, MODIFY, SEND and the missing-comment warning) instead of drawn illustrations.

## 1.0.1 · 2026-12-16

- The missing-comment warning now appears only for OpenCode's `shell` tool. Other tools with a `command` still get a banner when their command carries the comments.
- The warning adds a hint: “Consider Reject and ask why.”
- Invisible format characters, such as zero-width spaces, are replaced in explanation text like control characters.
- Installation explains how to check the release tarball's SHA-256. Releases now carry signed build provenance (`gh attestation verify`).
- GitHub Actions are pinned to commit hashes. Dependabot no longer bumps the OpenCode and OpenTUI packages or major `@types/node` versions on its own; they follow the targeted OpenCode release.
- Tests use the real OpenCode 2.5.1 tool-part shape (`name`, not `tool`).
- Development: TypeScript 7.0.2.

## 1.0.0 · 2026-12-16

First release for the OpenCode V2 terminal.

- See an agent's command label, approval suggestion, What and Why above the native prompt.
- Choose colors for seven built-in labels, add your own and toggle the missing-comment warning.
- Show context only for a single pending request with an exact command link, including a lone descendant request viewed from the root.
- Get started with [local package installation](docs/installation.md) and [command examples](examples/commands.md).
