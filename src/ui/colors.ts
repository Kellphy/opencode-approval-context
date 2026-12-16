import { explainCommand } from "../core/parser.ts"
import type { Config } from "../core/types.ts"

export interface Banner {
  color: string
  lines: string[]
}

const MAX_LINE = 160

function bounded(text: string, limit = MAX_LINE): string {
  if (text.length <= limit) return text
  return text.slice(0, limit - 1).replace(/[\ud800-\udbff]$/, "") + "…"
}

// Only shell commands are expected to carry the comment block; other tools get no missing-comment warning.
const SHELL_TOOL = "shell"

export function bannerFor(command: string | undefined, config: Config, tool = SHELL_TOOL): Banner | undefined {
  if (command === undefined) return undefined
  const explanation = explainCommand(command, config)
  if (!explanation) {
    if (!config.warnOnMissing || tool !== SHELL_TOOL) return undefined
    return { color: "#f7768e", lines: ["⚠ This command has no explanation comment. Consider Reject and ask why."] }
  }

  const { label, advice, lines } = explanation
  const suffix = `] [${advice ?? "advice missing"}]`
  const prefix = "▶ ["
  const header = prefix + bounded(label, MAX_LINE - prefix.length - suffix.length) + suffix
  return {
    color: config.labels[label],
    lines: [header, ...lines.map(line => bounded(`▶ ${line}`).replace(/[\p{Cc}\p{Cf}\p{Bidi_Control}\u2028\u2029]/gu, " "))],
  }
}
