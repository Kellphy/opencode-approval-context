type MessageLookup = (session: string, id: string) => unknown

export interface LinkedCommand {
  command: string
  tool: string
}

function record(value: unknown): Record<string, unknown> | undefined {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return value as Record<string, unknown>
  }
}

export function linkedCommand(request: unknown, getMessage: MessageLookup): LinkedCommand | undefined {
  const permission = record(request)
  const sessionID = permission?.sessionID
  const source = record(permission?.source)
  if (typeof sessionID !== "string" || !sessionID || !source) return undefined
  if (source.type !== undefined && source.type !== "tool") return undefined
  if (typeof source.messageID !== "string" || !source.messageID || typeof source.id !== "string" || !source.id) return undefined

  const message = record(getMessage(sessionID, source.messageID))
  if (message?.type !== "assistant" || !Array.isArray(message.content)) return undefined
  for (const item of message.content) {
    const part = record(item)
    if (part?.type !== "tool" || part.id !== source.id) continue
    const input = record(record(part.state)?.input)
    if (typeof input?.command !== "string") return undefined
    return { command: input.command, tool: typeof part.name === "string" ? part.name : "" }
  }
}

interface SessionData {
  get(id: string): { parentID?: string } | undefined
  family(id: string): string[]
  permission: { list(id: string): unknown[] | undefined }
  message: { get: MessageLookup }
}

export function pendingCommand(sessionID: string, session: SessionData): LinkedCommand | undefined {
  const ids = session.get(sessionID)?.parentID
    ? [sessionID]
    : [sessionID, ...session.family(sessionID).filter(id => id !== sessionID)]
  const requests = ids.flatMap(id => session.permission.list(id) ?? [])

  // OpenCode may pin an earlier request. The slot exposes only the session, not the pinned ID.
  if (requests.length !== 1) return undefined
  return linkedCommand(requests[0], (id, messageID) => session.message.get(id, messageID))
}
