import { DEFAULT_LABELS } from "./labels.ts"
import type { Advice, Config, Explanation } from "./types.ts"

// Match either tag order without interpolating user-defined labels into a regex.
const HEADER = /^(?:\[([A-Z]+)\]\s*(?:\[(Once|Always)\])?|\[(Once|Always)\]\s*\[([A-Z]+)\])\s*/

function commentText(line: string): string {
  return line.replace(/^#+\s*/, "")
}

function parseAt(lines: string[], start: number, labels: Config["labels"]): Explanation | undefined {
  const header = commentText(lines[start])
  const match = HEADER.exec(header)
  if (!match) return undefined

  const label = match[1] ?? match[4]
  if (!Object.hasOwn(labels, label)) return undefined
  const advice = (match[2] ?? match[3]) as Advice | undefined
  const inline = header.slice(match[0].length)
  const text = inline ? [inline] : []
  for (let i = start + 1; text.length < 2 && lines[i]?.startsWith("#"); i++) {
    text.push(commentText(lines[i]))
  }
  return {
    label,
    advice,
    lines: text.map((line, index) => {
      const content = line.replace(/^\[(What|Why)\]:?\s*/i, "")
      return `${index === 0 ? "[What]" : "[Why]"} ${content}`
    }),
  }
}

export function explainCommand(command: string, config?: Config): Explanation | undefined {
  const labels = config?.labels ?? DEFAULT_LABELS
  const lines = command.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
  const lastCommand = lines.findLastIndex(line => !line.startsWith("#"))

  // Ordinary comments can precede a trailing header. A leading header must be first.
  for (let i = lastCommand + 1; i < lines.length; i++) {
    const explanation = parseAt(lines, i, labels)
    if (explanation) return explanation
  }
  if (lines[0]?.startsWith("#")) return parseAt(lines, 0, labels)
}
