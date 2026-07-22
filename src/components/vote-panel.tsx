import { useEffect, useState } from 'react'
import { supabase, type Poll } from '@/lib/supabase'
import { percent } from '@/lib/results'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type Choice = 'a' | 'b'
type Results = { a: number; b: number }

// Remember locally which polls this browser already voted on, so we show
// results instead of the buttons on return. This is a UX guard, not security —
// the real integrity rules live in the database's RLS policies.
const votedKey = (pollId: string) => `voted:${pollId}`

export function VotePanel() {
  const [polls, setPolls] = useState<Poll[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('polls')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message)
        else setPolls(data ?? [])
        setLoading(false)
      })
  }, [])

  return (
    <section className="mx-auto w-full max-w-3xl px-6 pt-16 pb-8 text-left">
      <p className="mb-2 font-mono text-xs tracking-widest text-neutral-500 uppercase">
        Cast your vote
      </p>
      <h2 className="mb-10 text-2xl font-semibold text-black">
        Morisien ki pli content : roti ou dal puri?
      </h2>

      {loading ? (
        <p className="text-sm text-neutral-500">Loading polls…</p>
      ) : error ? (
        <p className="text-sm text-destructive">{error}</p>
      ) : polls.length === 0 ? (
        <p className="text-sm text-neutral-400">
          No polls yet — check back soon.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {polls.map((poll) => (
            <PollCard key={poll.id} poll={poll} />
          ))}
        </div>
      )}
    </section>
  )
}

function PollCard({ poll }: { poll: Poll }) {
  const [voted, setVoted] = useState<Choice | null>(null)
  const [results, setResults] = useState<Results | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const prior = localStorage.getItem(votedKey(poll.id)) as Choice | null
    if (prior) {
      setVoted(prior)
      loadResults()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [poll.id])

  async function loadResults() {
    const { data, error } = await supabase
      .from('votes')
      .select('choice')
      .eq('poll_id', poll.id)
    if (error) {
      setError(error.message)
      return
    }
    setResults({
      a: data.filter((v) => v.choice === 'a').length,
      b: data.filter((v) => v.choice === 'b').length,
    })
  }

  async function vote(choice: Choice) {
    setBusy(true)
    setError(null)
    const { error } = await supabase
      .from('votes')
      .insert({ poll_id: poll.id, choice })
    if (error) {
      setError(error.message)
      setBusy(false)
      return
    }
    localStorage.setItem(votedKey(poll.id), choice)
    setVoted(choice)
    await loadResults()
    setBusy(false)
  }

  const total = results ? results.a + results.b : 0

  return (
    <Card className="border-neutral-200 bg-white text-black shadow-none">
      <CardHeader>
        <CardTitle className="text-lg text-black">{poll.question}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {voted ? (
          <div className="flex flex-col gap-3">
            <ResultBar
              label={poll.option_a}
              count={results?.a ?? 0}
              total={total}
              picked={voted === 'a'}
            />
            <ResultBar
              label={poll.option_b}
              count={results?.b ?? 0}
              total={total}
              picked={voted === 'b'}
            />
            <p className="text-xs text-neutral-400">
              {total} vote{total === 1 ? '' : 's'} · thanks for voting
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              disabled={busy}
              onClick={() => vote('a')}
              className="h-auto min-h-24 rounded-xl border-neutral-300 py-6 text-base font-medium whitespace-normal hover:border-black"
            >
              {poll.option_a}
            </Button>
            <Button
              variant="outline"
              disabled={busy}
              onClick={() => vote('b')}
              className="h-auto min-h-24 rounded-xl border-neutral-300 py-6 text-base font-medium whitespace-normal hover:border-black"
            >
              {poll.option_b}
            </Button>
          </div>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  )
}

function ResultBar({
  label,
  count,
  total,
  picked,
}: {
  label: string
  count: number
  total: number
  picked: boolean
}) {
  const pct = percent(count, total)
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-sm">
        <span className={picked ? 'font-medium text-black' : 'text-neutral-600'}>
          {label}
          {picked && ' ✓'}
        </span>
        <span className="text-neutral-500">{pct}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
        <div
          className={`h-full rounded-full ${picked ? 'bg-black' : 'bg-neutral-400'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
