import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

// A fake in-memory backend that stands in for Supabase. Tests never touch the
// network or a real database — we assert against this instead.
const db = vi.hoisted(() => {
  const polls = [
    {
      id: 'p1',
      question: 'Roti or Dal puri?',
      option_a: 'Roti',
      option_b: 'Dal puri',
      created_at: '2024-01-01',
    },
  ]
  const votes: { poll_id: string; choice: string }[] = []
  return { polls, votes }
})

vi.mock('@/lib/supabase', () => ({
  supabase: {
    from: (table: string) => {
      if (table === 'polls') {
        return {
          select: () => ({
            order: () => Promise.resolve({ data: db.polls, error: null }),
          }),
        }
      }
      // votes
      return {
        select: () => ({
          eq: (_col: string, pollId: string) =>
            Promise.resolve({
              data: db.votes.filter((v) => v.poll_id === pollId),
              error: null,
            }),
        }),
        insert: (row: { poll_id: string; choice: string }) => {
          db.votes.push(row)
          return Promise.resolve({ error: null })
        },
      }
    },
  },
}))

import { VotePanel } from '@/components/vote-panel'

beforeEach(() => {
  db.votes.length = 0
  localStorage.clear()
})

describe('VotePanel', () => {
  it('shows the poll and its two choices', async () => {
    render(<VotePanel />)
    expect(await screen.findByText('Roti or Dal puri?')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Roti' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Dal puri' })).toBeInTheDocument()
  })

  it('records a vote and shows results', async () => {
    const user = userEvent.setup()
    render(<VotePanel />)

    await user.click(await screen.findByRole('button', { name: 'Roti' }))

    // The vote reached our fake backend...
    expect(db.votes).toEqual([{ poll_id: 'p1', choice: 'a' }])

    // ...and the UI switched from buttons to results.
    expect(await screen.findByText(/thanks for voting/i)).toBeInTheDocument()
    expect(screen.getByText('100%')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Roti' }),
    ).not.toBeInTheDocument()
  })
})
