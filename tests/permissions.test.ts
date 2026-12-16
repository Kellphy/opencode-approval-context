import assert from "node:assert/strict"
import { test } from "node:test"
import { readConfig } from "../src/config.ts"
import { linkedCommand, pendingCommand } from "../src/integration/permissions.ts"
import { bannerFor } from "../src/ui/colors.ts"

const request = { sessionID: "child", source: { type: "tool", messageID: "message", id: "second" } }
const message = {
  type: "assistant",
  content: [
    { type: "tool", id: "first", tool: "shell", state: { input: { command: "npm test" } } },
    { type: "tool", id: "second", tool: "custom", state: { input: { command: "git status" } } },
  ],
}
const lookup = (session: string, id: string) => session === "child" && id === "message" ? message : undefined

test("uses the exact session, message and second tool even for a custom tool", () => {
  assert.equal(linkedCommand(request, lookup), 'git status')
})

test("does not fall back to a neighboring tool or a missing source", () => {
  assert.equal(linkedCommand({ ...request, source: { ...request.source, id: "missing" } }, lookup), undefined)
  assert.equal(linkedCommand({ sessionID: "child" }, lookup), undefined)
  assert.equal(linkedCommand(request, () => undefined), undefined)
})

test("ignores non-assistant messages, non-tool parts and non-string commands", () => {
  assert.equal(linkedCommand(request, () => ({ ...message, type: "user" })), undefined)
  const part = message.content[1]
  for (const invalid of [{ ...part, type: "text" }, { ...part, state: { input: { command: 42 } } }, null]) {
    assert.equal(linkedCommand(request, () => ({ type: "assistant", content: [invalid] })), undefined)
  }
})

function sessions(pending: Record<string, unknown[]>) {
  return {
    get: (id: string) => ({ parentID: id === "root" ? undefined : "root" }),
    family: () => ["root", "child", "sibling"],
    permission: { list: (id: string) => pending[id] },
    message: { get: lookup },
  }
}

test("shows a lone root command when the family includes the root", () => {
  const session = sessions({ root: [{ ...request, sessionID: "root" }] })
  session.message.get = (id, messageID) => id === "root" && messageID === "message" ? message : undefined
  assert.equal(pendingCommand("root", session), "git status")
})

test("the root shows a lone descendant's command and clears it after approval", () => {
  assert.equal(pendingCommand("root", sessions({ child: [request] })), "git status")
  assert.equal(pendingCommand("root", sessions({})), undefined)
})

test("a child only considers its own requests", () => {
  const session = sessions({ root: [{}], child: [request] })
  assert.equal(pendingCommand("child", session), "git status")
  assert.equal(pendingCommand("sibling", session), undefined)
})

test("hides ambiguous requests even when only one links to a command", () => {
  assert.equal(pendingCommand("root", sessions({ child: [request], sibling: [{}] })), undefined)
  assert.equal(pendingCommand("child", sessions({ child: [request, {}] })), undefined)
  assert.equal(pendingCommand("root", sessions({ root: [{}], child: [request] })), undefined)
})

const config = readConfig({})

test("warns only for a linked command missing context, unless disabled", () => {
  assert.equal(bannerFor(undefined, config), undefined)
  assert.equal(bannerFor('id', config)?.color, '#f7768e')
  assert.match(bannerFor("id", config)!.lines.join(""), /no explanation/i)
  assert.equal(bannerFor("id", readConfig({ warnOnMissing: false })), undefined)
})

test("keeps partial explanations visible without inventing advice or a reason", () => {
  assert.deepEqual(bannerFor("id\n# [READ]", config), {
    color: "#7aa2f7", lines: ["▶ [READ] [advice missing]"],
  })
  const custom = readConfig({ labels: { CHECK: "#123456" }, warnOnMissing: false })
  assert.deepEqual(bannerFor("id\n# [CHECK] [Once]\n# [What] Shows identity", custom), {
    color: "#123456", lines: ["▶ [CHECK] [Once]", "▶ [What] Shows identity"],
  })
})

test("renders plain text without terminal controls on either explanation line", () => {
  const command = "id\n# [READ] [Always]\n# Shows\x1b[31m identity\x07\n# Check\tuser\x9b2J"
  const { lines } = bannerFor(command, config)!
  assert.doesNotMatch(lines.join(''), /[\x00-\x1f]/)
  assert.doesNotMatch(lines.join(""), /[\x7f-\x9f]/)
  assert.match(lines[1], /\[What\] Shows.*identity/)
  assert.match(lines[2], /\[Why\] Check.*user/)
})

test("bounds each displayed line independently, including long configured labels", () => {
  const label = "A".repeat(200)
  const options = readConfig({ labels: { [label]: "#112233" } })
  const command = `id\n# [${label}] [Once]\n# ${"x".repeat(200)}\n# ${"y".repeat(200)}`
  const { lines } = bannerFor(command, options)!
  assert.deepEqual(lines.map(line => line.length), [160, 160, 160])
  assert.match(lines[0], /\[Once\]$/)
  assert.match(lines[1], /^▶ \[What\] x+/)
  assert.match(lines[2], /^▶ \[Why\] y+/)
})
