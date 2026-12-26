import { createClient } from '@supabase/supabase-js'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { POST } from '@/app/api/subscribe/route'
import { handleSubscribe } from '@/lib/subscribe'

// A stand-in for the Supabase REST API in front of the subscribers table. It enforces the table's
// unique email the way Postgres does: a second insert of the same email fails with 409 (code 23505)
// unless the request asks PostgREST to ignore duplicates.
const subscribersApi = (options: { failWith?: number } = {}) => {
  const emails = new Set<string>()
  let requests = 0
  const fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    requests += 1
    if (options.failWith) return Response.json({ message: 'database unavailable' }, { status: options.failWith })
    const url = new URL(String(input))
    if (init?.method !== 'POST' || url.pathname !== '/rest/v1/subscribers') {
      return Response.json({ message: 'not found' }, { status: 404 })
    }
    const ignoreDuplicates = (new Headers(init.headers).get('prefer') ?? '').includes('resolution=ignore-duplicates')
    const { email } = JSON.parse(String(init.body)) as { email: string }
    if (emails.has(email) && !ignoreDuplicates) {
      return Response.json({ code: '23505', message: 'duplicate key value violates unique constraint' }, { status: 409 })
    }
    emails.add(email)
    return new Response(null, { status: 201 })
  }
  const db = createClient('http://db.test', 'service-role-key', { global: { fetch } })
  return { db, emails, requestCount: () => requests }
}

const signup = (body: unknown) =>
  new Request('http://site.test/api/subscribe', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })

let logged: unknown[][]
beforeEach(() => {
  logged = []
  vi.spyOn(console, 'error').mockImplementation((...args) => void logged.push(args))
})
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
})

describe('subscribing', () => {
  it('stores a valid email and answers 200', async () => {
    const api = subscribersApi()
    const response = await handleSubscribe(signup({ email: 'ada@example.com' }), () => api.db)
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true })
    expect([...api.emails]).toEqual(['ada@example.com'])
  })

  it('stores the address trimmed and lowercased', async () => {
    const api = subscribersApi()
    await handleSubscribe(signup({ email: '  Ada@Example.COM ' }), () => api.db)
    expect([...api.emails]).toEqual(['ada@example.com'])
  })

  it.each([
    ['no body field', {}],
    ['an empty email', { email: '' }],
    ['text with no @', { email: 'nope' }],
    ['a domain with no dot', { email: 'ada@example' }],
    ['a space in the address', { email: 'ada lovelace@example.com' }],
    ['a number', { email: 42 }],
    ['an address over 254 characters', { email: `${'a'.repeat(250)}@example.com` }],
    ['text that is not JSON', 'not json'],
    ['JSON null', 'null'],
  ])('refuses %s with 400 and writes nothing', async (_, body) => {
    const api = subscribersApi()
    const response = await handleSubscribe(signup(body), () => api.db)
    expect(response.status).toBe(400)
    expect(await response.json()).toMatchObject({ error: 'invalid_email' })
    expect(api.requestCount()).toBe(0)
  })

  it('succeeds again for a repeat signup and still holds one row', async () => {
    const api = subscribersApi()
    const first = await handleSubscribe(signup({ email: 'ada@example.com' }), () => api.db)
    const again = await handleSubscribe(signup({ email: 'ada@example.com' }), () => api.db)
    const differentCase = await handleSubscribe(signup({ email: 'ADA@example.com' }), () => api.db)
    expect([first.status, again.status, differentCase.status]).toEqual([200, 200, 200])
    expect(api.emails.size).toBe(1)
  })

  it('answers 500 when the database fails, without logging the address', async () => {
    const api = subscribersApi({ failWith: 503 })
    const response = await handleSubscribe(signup({ email: 'ada@example.com' }), () => api.db)
    expect(response.status).toBe(500)
    expect(await response.json()).toMatchObject({ error: 'unavailable' })
    expect(JSON.stringify(logged)).not.toContain('ada@example.com')
  })
})

describe('the /api/subscribe route', () => {
  it.each([
    ['the secret key', { NEXT_PUBLIC_SUPABASE_URL: 'http://db.test', SUPABASE_SECRET_KEY: '' }],
    ['the project URL', { NEXT_PUBLIC_SUPABASE_URL: '', SUPABASE_SECRET_KEY: 'secret' }],
  ])('answers 500 "Signup is not set up yet." when %s is missing', async (_, env) => {
    for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value)
    const response = await POST(signup({ email: 'ada@example.com' }))
    expect(response.status).toBe(500)
    expect(await response.json()).toEqual({ error: 'not_configured', message: 'Signup is not set up yet.' })
  })

  it('refuses an invalid email before it needs the Supabase settings', async () => {
    vi.stubEnv('SUPABASE_SECRET_KEY', '')
    const response = await POST(signup({ email: 'nope' }))
    expect(response.status).toBe(400)
  })
})
