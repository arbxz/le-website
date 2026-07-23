import { describe, it, expect } from 'vitest'
import { validatePoll, validateEmail, POLL_LIMITS } from '@/lib/validation'

describe('validatePoll', () => {
  const valid = { question: 'Roti or Dal puri?', optionA: 'Roti', optionB: 'Dal puri' }

  it('accepts a well-formed poll', () => {
    expect(validatePoll(valid)).toEqual({})
  })

  it('rejects a whitespace-only question', () => {
    expect(validatePoll({ ...valid, question: '   ' }).question).toBeDefined()
  })

  it('rejects a question that is too short', () => {
    expect(validatePoll({ ...valid, question: 'hi' }).question).toBeDefined()
  })

  it('caps oversized input to protect the backend', () => {
    const huge = 'x'.repeat(POLL_LIMITS.question.max + 1)
    expect(validatePoll({ ...valid, question: huge }).question).toBeDefined()
  })

  it('requires both options', () => {
    const errors = validatePoll({ question: 'A good question', optionA: '', optionB: '' })
    expect(errors.optionA).toBeDefined()
    expect(errors.optionB).toBeDefined()
  })

  it('rejects two identical choices (case-insensitive)', () => {
    expect(validatePoll({ ...valid, optionA: 'Roti', optionB: 'roti' }).optionB).toBeDefined()
  })
})

describe('validateEmail', () => {
  it('accepts a valid email', () => {
    expect(validateEmail('admin@example.com')).toBeNull()
  })

  it('rejects empty and malformed input', () => {
    expect(validateEmail('')).not.toBeNull()
    expect(validateEmail('not-an-email')).not.toBeNull()
  })
})
