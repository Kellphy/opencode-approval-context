# Contributing

Start with a [bug report](https://github.com/Kellphy/opencode-approval-context/issues/new?template=bug-report.yml) or [feature request](https://github.com/Kellphy/opencode-approval-context/issues/new?template=feature-request.yml) for behavior changes. Small documentation fixes can go straight to a pull request. Follow the [code of conduct](CODE_OF_CONDUCT.md) and use the [private reporting instructions](SECURITY.md) for security issues.

## Local checks

Use **Node 26.x, at least 26.4.0**, with npm for the full development install. The pinned OpenTUI dependency requires that Node minimum. From a source checkout:

```sh
npm ci
npm test
npm run typecheck
npm pack --dry-run
```

**Node 24** can run `npm test` directly from a clean checkout without installing dependencies. That checks the parser, configuration, request matching and display model. Use Node 26.x for installing OpenTUI, checking types and preparing releases.

## Before opening a pull request

- Keep the [plugin display-only](docs/architecture.md). Include a regression case for behavior changes, especially around missing links or competing permissions.
- For visual changes, include a sanitized example. Check the README at 375 and 900 px with and without images. Keep the command and instructions selectable.
- Check the tarball listing: expect `package.json`, `README.md`, `LICENSE`, `src/`, `assets/`, the documented examples, `docs/*.md`, the root community guides and `.github/workflows/release.yml`. Verify that the README's local links work in the extracted archive. Keep internal notes, tests, local settings and review artifacts out of the package.
- Describe what changed, how you checked it and any limits. Keep unrelated edits out of the diff.

## Maintainer release process

Update the version in the manifest and lockfile, the changelog, the README badge and its [SVG](assets/version.svg), and versioned links. Review the package listing and wait for CI to pass on the intended commit. Push a matching `v` tag (for example, `v1.0.0`). [The release workflow](.github/workflows/release.yml) reruns CI on the tag, checks the version, signs build provenance for the package tarball and attaches it to a GitHub release. Distribution is through GitHub; the workflow doesn't publish to npm.
