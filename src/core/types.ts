export interface Config {
  labels: Record<string, string>
  warnOnMissing: boolean
}

export type Advice = "Once" | "Always"

export interface Explanation {
  label: string
  advice?: Advice
  lines: string[]
}
