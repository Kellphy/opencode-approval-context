import { DEFAULT_LABELS } from "./core/labels.ts"
import type { Config } from "./core/types.ts"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

export function readConfig(options: unknown): Config {
  const settings = isRecord(options) ? options : {}
  const labels: Record<string, string> = { ...DEFAULT_LABELS }
  if (isRecord(settings.labels)) {
    for (const [name, color] of Object.entries(settings.labels)) {
      if (/^[A-Z]+$/.test(name) && typeof color === "string" && /^#[a-f0-9]{6}$/i.test(color)) {
        labels[name] = color
      }
    }
  }
  return { labels, warnOnMissing: settings.warnOnMissing !== false }
}
