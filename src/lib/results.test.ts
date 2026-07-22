import { describe, it, expect } from 'vitest'
import { percent } from '@/lib/results'

describe('percent', () => {
  it('returns 0 when there are no votes (avoids NaN)', () => {
    expect(percent(0, 0)).toBe(0)
  })

  it('computes a whole-number share of the total', () => {
    expect(percent(1, 4)).toBe(25)
    expect(percent(3, 4)).toBe(75)
  })

  it('rounds to the nearest whole percent', () => {
    expect(percent(1, 3)).toBe(33)
    expect(percent(2, 3)).toBe(67)
  })

  it('handles a unanimous poll', () => {
    expect(percent(5, 5)).toBe(100)
  })
})
