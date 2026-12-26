export type Email = string & { readonly __brand: 'Email' }

const SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_LENGTH = 254

// Trims and lowercases, so one address is one row whatever case it was typed in.
export const parseEmail = (raw: unknown): Email | null => {
  if (typeof raw !== 'string') return null
  const email = raw.trim().toLowerCase()
  return email.length <= MAX_LENGTH && SHAPE.test(email) ? (email as Email) : null
}
