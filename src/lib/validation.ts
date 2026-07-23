// Input validation for the admin forms.
//
// Secure-coding note: this runs in the browser for fast feedback, but it is NOT
// a security boundary — a determined user can bypass any client-side check. The
// same limits are enforced again in the database (see supabase/schema.sql), so
// bad input is rejected even if this code is skipped. Validate on the client for
// UX; enforce on the server for safety.

// Bounds are an allowlist: we say exactly what is acceptable and reject the rest.
// Upper limits also cap payload size, so nobody can shove a megabyte of text at
// the database through the form.
export const POLL_LIMITS = {
  question: { min: 3, max: 200 },
  option: { min: 1, max: 80 },
} as const

export type PollInput = {
  question: string
  optionA: string
  optionB: string
}

export type PollErrors = Partial<
  Record<'question' | 'optionA' | 'optionB', string>
>

export function validatePoll(input: PollInput): PollErrors {
  const errors: PollErrors = {}

  // Normalise first: trim whitespace so " " never counts as real input.
  const question = input.question.trim()
  const optionA = input.optionA.trim()
  const optionB = input.optionB.trim()

  const { question: q, option: o } = POLL_LIMITS

  if (question.length < q.min) {
    errors.question = `Question must be at least ${q.min} characters.`
  } else if (question.length > q.max) {
    errors.question = `Question must be ${q.max} characters or fewer.`
  }

  if (optionA.length < o.min) {
    errors.optionA = 'Option A is required.'
  } else if (optionA.length > o.max) {
    errors.optionA = `Option A must be ${o.max} characters or fewer.`
  }

  if (optionB.length < o.min) {
    errors.optionB = 'Option B is required.'
  } else if (optionB.length > o.max) {
    errors.optionB = `Option B must be ${o.max} characters or fewer.`
  }

  // A vote needs two distinct choices.
  if (!errors.optionA && !errors.optionB && optionA.toLowerCase() === optionB.toLowerCase()) {
    errors.optionB = 'The two choices must be different.'
  }

  return errors
}

// Minimal email shape check for the login form. Real authentication is done by
// Supabase; this only stops obviously malformed input before we make a request.
export function validateEmail(email: string): string | null {
  const value = email.trim()
  if (!value) return 'Email is required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email.'
  return null
}
