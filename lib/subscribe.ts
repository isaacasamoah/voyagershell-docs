import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { parseEmail } from '@/lib/email'

export type SubscriberDb = Pick<SupabaseClient, 'from'>

const MESSAGES = {
  invalid_email: 'That email address does not look right.',
  not_configured: 'Signup is not set up yet.',
  unavailable: 'Something went wrong. Try again in a moment.',
} as const

const fail = (error: keyof typeof MESSAGES, status: number) =>
  Response.json({ error, message: MESSAGES[error] }, { status })

const readEmail = async (request: Request) => {
  try {
    const body: unknown = await request.json()
    return parseEmail(typeof body === 'object' && body !== null ? (body as { email?: unknown }).email : undefined)
  } catch {
    return null
  }
}

// The only writer to the subscribers table. A repeat signup does nothing and still succeeds.
// getDb returns null when the Supabase settings are missing.
export const handleSubscribe = async (request: Request, getDb: () => SubscriberDb | null): Promise<Response> => {
  const email = await readEmail(request)
  if (!email) return fail('invalid_email', 400)

  const db = getDb()
  if (!db) return fail('not_configured', 500)

  try {
    const { error } = await db.from('subscribers').upsert({ email }, { onConflict: 'email', ignoreDuplicates: true })
    if (error) throw error
    return Response.json({ ok: true })
  } catch (error) {
    // Log the failure's code and message only: never the address and never a key.
    const { code, message } = error as { code?: string; message?: string }
    console.error('subscribe failed', code, message)
    return fail('unavailable', 500)
  }
}

// Server only: the secret key bypasses row level security, which is how the subscribers table is written.
export const serviceClient = (): SubscriberDb | null => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SECRET_KEY
  return url && key ? createClient(url, key, { auth: { persistSession: false } }) : null
}
