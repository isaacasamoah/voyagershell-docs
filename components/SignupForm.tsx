'use client'

import { useState } from 'react'

type Signup =
  | { status: 'idle' }
  | { status: 'sending' }
  | { status: 'done' }
  | { status: 'error'; message: string }

const FALLBACK_FAILURE = 'Something went wrong. Try again in a moment.'

// The API's error body carries a plain message; show it as is.
const failureMessage = async (response: Response) => {
  const body: unknown = await response.json().catch(() => null)
  return typeof body === 'object' && body !== null && 'message' in body && typeof body.message === 'string'
    ? body.message
    : FALLBACK_FAILURE
}

export const SignupForm = () => {
  const [email, setEmail] = useState('')
  const [signup, setSignup] = useState<Signup>({ status: 'idle' })
  const sending = signup.status === 'sending'

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (sending) return
    setSignup({ status: 'sending' })
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setSignup(response.ok ? { status: 'done' } : { status: 'error', message: await failureMessage(response) })
    } catch {
      setSignup({ status: 'error', message: FALLBACK_FAILURE })
    }
  }

  if (signup.status === 'done') {
    return (
      <p role="status" className="text-center text-slate-300">
        <span className="text-green-500">&#10003;</span> You&apos;re on the list. We&apos;ll email you VoyagerShell updates.
      </p>
    )
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-xs flex-col gap-3">
      <input
        type="email"
        required
        name="email"
        autoComplete="email"
        aria-label="Email address"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value)
          if (signup.status === 'error') setSignup({ status: 'idle' })
        }}
        placeholder="you@example.com"
        disabled={sending}
        className="h-9 border border-white/15 bg-transparent px-3 text-sm text-slate-200 placeholder-slate-700 outline-none focus:border-indigo-400"
      />
      <button
        type="submit"
        disabled={sending}
        className="h-9 border border-white/15 text-xs font-bold uppercase tracking-wider text-slate-200 transition hover:border-indigo-400 disabled:text-amber-400"
      >
        {sending ? 'Sending...' : 'Sign up'}
      </button>
      <p className="text-center text-xs text-slate-500">
        We use your email only to send VoyagerShell updates, and never share it. Reply to any update to be removed.
      </p>
      {signup.status === 'error' && (
        <p role="alert" className="text-center text-xs text-red-400">
          {signup.message}
        </p>
      )}
    </form>
  )
}
