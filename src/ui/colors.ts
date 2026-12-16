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

export function bannerFor(command: string | undefined, config: Config): Banner | undefined {
  if (command === undefined) return undefined
  const explanation = explainCommand(command, config)
  if (!explanation) {
    if (!config.warnOnMissing) return undefined
    return { color: "#f7768e", lines: ["⚠ This command has no explanation comment."] }
  }

  const { label, advice, lines } = explanation
  const suffix = `] [${advice ?? "advice missing"}]`
  const prefix = "▶ ["
  const header = prefix + bounded(label, MAX_LINE - prefix.length - suffix.length) + suffix
  return {
    color: config.labels[label],
    lines: [header, ...lines.map(line => bounded(`▶ ${line}`).replace(/[\p{Cc}\p{Bidi_Control}\u2028\u2029]/gu, " "))],
  }
}
