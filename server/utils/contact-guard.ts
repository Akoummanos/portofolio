import type { H3Event } from 'h3'

const RATE_LIMIT_MAX = 3
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000
const MIN_FILL_TIME_MS = 2500
const MAX_FILL_TIME_MS = 60 * 60 * 1000

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export interface ContactPayload {
  name: string
  email: string
  message: string
  ip: string
}

export interface ContactBody {
  name?: unknown
  email?: unknown
  message?: unknown
  website?: unknown
  startedAt?: unknown
}

export function assertSameOrigin(event: H3Event) {
  const origin = getHeader(event, 'origin') || getHeader(event, 'referer') || ''
  const host = getHeader(event, 'host') || ''
  if (origin && host && !origin.includes(host)) {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
  }
}

export async function assertWithinRateLimit(ip: string) {
  const storage = useStorage('contact-rl')
  const key = `ip:${ip}`
  const now = Date.now()
  const history = ((await storage.getItem<number[]>(key)) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  )
  if (history.length >= RATE_LIMIT_MAX) {
    throw createError({ statusCode: 429, statusMessage: 'Too many requests' })
  }
  return {
    record: async () => {
      history.push(now)
      await storage.setItem(key, history)
    },
  }
}

export function parseContactBody(body: ContactBody): ContactPayload | null {
  if (typeof body !== 'object' || body === null) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid body' })
  }

  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return null
  }

  const startedAt = Number(body.startedAt)
  if (!Number.isFinite(startedAt)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid submission' })
  }
  const elapsed = Date.now() - startedAt
  if (elapsed < MIN_FILL_TIME_MS || elapsed > MAX_FILL_TIME_MS) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid submission' })
  }

  const name = String(body.name ?? '').trim().slice(0, 120)
  const email = String(body.email ?? '').trim().slice(0, 200)
  const message = String(body.message ?? '').trim().slice(0, 4000)

  if (!name) throw createError({ statusCode: 400, statusMessage: 'Name is required' })
  if (!EMAIL_REGEX.test(email))
    throw createError({ statusCode: 400, statusMessage: 'Invalid email' })
  if (message.length < 10)
    throw createError({ statusCode: 400, statusMessage: 'Message too short' })

  if (/(https?:\/\/|www\.)/i.test(message) && message.length < 60) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid submission' })
  }

  return { name, email, message, ip: '' }
}
