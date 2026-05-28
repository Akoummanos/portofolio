import type { ContactBody } from '../utils/contact-guard'

interface CloudflareEventContext {
  cloudflare?: {
    env?: Record<string, string | undefined>
  }
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const cloudflareEnv = (event.context as CloudflareEventContext).cloudflare?.env ?? {}
  const resendApiKey = config.resendApiKey || cloudflareEnv.NUXT_RESEND_API_KEY
  const contactFromEmail = config.contactFromEmail || cloudflareEnv.NUXT_CONTACT_FROM_EMAIL
  const contactToEmail = config.contactToEmail || cloudflareEnv.NUXT_CONTACT_TO_EMAIL

  if (!resendApiKey || !contactFromEmail || !contactToEmail) {
    throw createError({ statusCode: 500, statusMessage: 'Contact form is not configured' })
  }

  assertSameOrigin(event)

  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const limiter = await assertWithinRateLimit(ip)

  const body = await readBody<ContactBody>(event)
  const payload = parseContactBody(body)
  if (!payload) {
    setResponseStatus(event, 200)
    return { ok: true }
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: contactFromEmail,
      to: [contactToEmail],
      reply_to: payload.email,
      subject: `Portfolio contact - ${payload.name}`,
      text: `${payload.message}\n\n--\nFrom: ${payload.name} <${payload.email}>\nIP: ${ip}`,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('[contact] resend error:', error)
    throw createError({
      statusCode: 502,
      statusMessage: 'Could not send message',
      data: { resend: error },
    })
  }

  await limiter.record()
  setResponseStatus(event, 200)
  return { ok: true }
})
