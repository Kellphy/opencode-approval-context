import assert from "node:assert/strict"
import { test } from "node:test"
import { readConfig } from "../src/config.ts"
import { explainCommand } from "../src/core/parser.ts"

test("reads the three trailing comments", () => {
  const command = "git push\n# [SEND] [Once]\n# [What] Pushes the branch.\n# [Why] Ready for review."
  assert.deepEqual(explainCommand(command), {
    label: "SEND", advice: "Once", lines: ["[What] Pushes the branch.", "[Why] Ready for review."],
  })
})

test("skips ordinary trailing comments before the label", () => {
  const command = "git status\n# note\n# [READ] [Once]\n# [What] Shows status.\n# [Why] Check."
  assert.deepEqual(explainCommand(command)?.lines, ["[What] Shows status.", "[Why] Check."])
})

test("falls back to three leading comments", () => {
  const command = "# [SEND] [Once]\n# [What] Pushes the branch.\n# [Why] Ready for review.\ngit push"
  assert.deepEqual(explainCommand(command), {
    label: "SEND", advice: "Once", lines: ["[What] Pushes the branch.", "[Why] Ready for review."],
  })
})

test("accepts advice first and adds missing tags by position", () => {
  const command = "git status\n# [Always] [READ]\n# git status\n# read-only, narrow"
  assert.deepEqual(explainCommand(command), {
    label: "READ", advice: "Always", lines: ["[What] git status", "[Why] read-only, narrow"],
  })
})

test("counts inline text as the first of at most two lines", () => {
  const command = "node --test\n# [RUN] [Once] Runs tests\n# [Why] Checks the fix\n# extra"
  assert.deepEqual(explainCommand(command)?.lines, ["[What] Runs tests", "[Why] Checks the fix"])
})

test("ignores a block between executable lines", () => {
  assert.equal(explainCommand("Get-Content x\n# [READ] [Once]\n# [What] hidden\nRemove-Item y"), undefined)
})

test("requires a recognized label", () => {
  assert.equal(explainCommand("winget --version"), undefined)
  assert.equal(explainCommand("winget --version\n# just a note"), undefined)
  assert.equal(explainCommand("x\n# [WRITE] [Once]"), undefined)
})

test("prefers a trailing label to a leading one on CRLF commands", () => {
  assert.equal(explainCommand('# [READ]\r\nwhoami\r\n# [RUN]')?.label, 'RUN')
})

test("keeps a bare label without inventing advice or text", () => {
  const explanation = explainCommand("npm install\n# [INSTALL]")
  assert.equal(explanation?.label, "INSTALL")
  assert.equal(explanation?.advice, undefined)
  assert.deepEqual(explanation?.lines, [])
})

test("uses the leading block when trailing comments lack a known label", () => {
  const command = "  ## [MODIFY]\n\n  # [why]: Updates the file\nedit file\n# note"
  assert.deepEqual(explainCommand(command)?.lines, ["[What] Updates the file"])
})

test("defaults to seven label colors and enables missing-context warnings", () => {
  assert.deepEqual(readConfig(null), {
    labels: {
      READ: "#7aa2f7", RUN: "#7aa2f7", CREATE: "#9ece6a", MODIFY: "#e0af68",
      DELETE: "#f7768e", INSTALL: "#f7768e", SEND: "#f7768e",
    },
    warnOnMissing: true,
  })
})

test("ignores invalid colors, label names and non-boolean warning settings", () => {
  const config = readConfig({
    labels: { READ: "#abc", SEND: 12, lower: "#123456", "BAD]": "#123456", EXTRA: "#12345678" },
    warnOnMissing: "false",
  })
  assert.deepEqual(config, readConfig(undefined))
})

test("keeps DEPLOY and a READ override when RUN has an invalid color", () => {
  const config = readConfig({ labels: { DEPLOY: "#ABCdef", RUN: "bad", READ: "#112233" } })
  assert.equal(config.labels.DEPLOY, "#ABCdef")
  assert.equal(config.labels.READ, "#112233")
  assert.equal(config.labels.RUN, "#7aa2f7")
})

test("adds DEPLOY, overrides RUN and disables warnings for this configuration only", () => {
  const config = readConfig({ labels: { DEPLOY: "#ABCdef", RUN: "#112233" }, warnOnMissing: false })
  assert.equal(config.warnOnMissing, false)
  assert.equal(config.labels.RUN, "#112233")
  assert.equal(config.labels.DEPLOY, "#ABCdef")
  const command = "deploy\n# [Once][DEPLOY] Publishes the app"
  assert.deepEqual(explainCommand(command, config), {
    label: "DEPLOY", advice: "Once", lines: ["[What] Publishes the app"],
  })
  assert.equal(explainCommand("whoami\n# [READ]", config)?.label, "READ")
  assert.equal(explainCommand(command), undefined)
  assert.equal(readConfig({}).labels.RUN, "#7aa2f7")
})
