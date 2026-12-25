/** Client helpers for submitting a chat lead to /api/leads. */

/** Keep in step with LIMITS.transcript in server/utils/leadValidation.ts (a test checks this). */
export const LEAD_TRANSCRIPT_MAX = 10_000

const OMITTED_MARKER = '[earlier messages omitted]'

/**
 * One line per message. A transcript over the server limit would make the whole lead fail,
 * so the oldest messages are dropped first; the latest ones matter most to sales.
 */
export function buildLeadTranscript(
  messages: { role: string; content: string }[],
  max = LEAD_TRANSCRIPT_MAX
): string {
  const lines = messages.map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content}`)
  const full = lines.join('\n')
  if (full.length <= max) return full

  let kept = lines
  let size = full.length + OMITTED_MARKER.length + 1
  while (kept.length > 1 && size > max) {
    size -= kept[0].length + 1
    kept = kept.slice(1)
  }
  const out = `${OMITTED_MARKER}\n${kept.join('\n')}`
  // A single message longer than the limit: keep its end.
  return out.length > max ? out.slice(out.length - max) : out
}

/**
 * Validation errors (400) say what to fix, e.g. "Name contains invalid characters.",
 * so show them. Anything else gets the generic message with the phone number.
 */
export function getLeadErrorMessage(err: unknown, supportPhone: string): string {
  const e = err as { statusCode?: number; data?: { statusCode?: number; statusMessage?: string } } | null
  const status = e?.statusCode ?? e?.data?.statusCode
  const reason = e?.data?.statusMessage
  if (status === 400 && typeof reason === 'string' && reason.trim()) {
    return `${reason.trim()} Please check your details and try again.`
  }
  return `Could not send your request. Please call ${supportPhone}.`
}
