/**
 * In-memory per-IP rate limit. Not durable on serverless — each instance has its own map.
 * Acceptable for v1 on a marketing site.
 */

type WindowState = {
  count: number
  windowStart: number
}

const store = new Map<string, WindowState>()

const WINDOW_MS = 60_000

function getLimitPerMinute(): number {
  const raw = process.env.CHAT_RATE_LIMIT_PER_MINUTE
  const parsed = raw ? Number.parseInt(raw, 10) : 15
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 15
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown"
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown"
}

export function checkChatRateLimit(ip: string): { allowed: boolean } {
  const limit = getLimitPerMinute()
  const now = Date.now()
  const entry = store.get(ip)

  if (!entry || now - entry.windowStart >= WINDOW_MS) {
    store.set(ip, { count: 1, windowStart: now })
    return { allowed: true }
  }

  if (entry.count >= limit) {
    return { allowed: false }
  }

  entry.count += 1
  return { allowed: true }
}
