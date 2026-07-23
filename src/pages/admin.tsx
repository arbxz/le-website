import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase, type Poll } from '@/lib/supabase'
import { useSession } from '@/lib/use-session'
import {
  validatePoll,
  validateEmail,
  POLL_LIMITS,
  type PollErrors,
} from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

// Small helper for showing a field-level validation message.
function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-sm text-destructive">{message}</p>
}

export function Admin() {
  const { session, loading } = useSession()

  return (
    <main className="min-h-screen w-full bg-white text-black">
      <div className="mx-auto w-full max-w-3xl px-6 py-16">
        <div className="mb-10 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Admin</h1>
          <Link
            to="/"
            className="font-mono text-xs text-neutral-500 underline underline-offset-4 hover:text-black"
          >
            ← home
          </Link>
        </div>

        {loading ? (
          <p className="text-sm text-neutral-500">Checking session…</p>
        ) : session ? (
          <PollManager email={session.user.email ?? ''} />
        ) : (
          <LoginForm />
        )}
      </div>
    </main>
  )
}

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    // Validate before making any network request.
    const emailProblem = validateEmail(email)
    setEmailError(emailProblem)
    if (emailProblem || !password) return

    setBusy(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (error) setError(error.message)
    setBusy(false)
  }

  return (
    <Card className="max-w-sm border-neutral-200 shadow-none">
      <CardHeader>
        <CardTitle className="text-lg">Sign in</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!emailError}
              autoComplete="email"
            />
            <FieldError message={emailError ?? undefined} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

function PollManager({ email }: { email: string }) {
  const [polls, setPolls] = useState<Poll[]>([])
  const [question, setQuestion] = useState('')
  const [optionA, setOptionA] = useState('')
  const [optionB, setOptionB] = useState('')
  const [fieldErrors, setFieldErrors] = useState<PollErrors>({})
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function loadPolls() {
    const { data, error } = await supabase
      .from('polls')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setPolls(data)
  }

  useEffect(() => {
    loadPolls()
  }, [])

  async function createPoll(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    // Validate before touching the network. If anything is off, show the
    // messages and stop — no request is made.
    const problems = validatePoll({ question, optionA, optionB })
    setFieldErrors(problems)
    if (Object.keys(problems).length > 0) return

    setBusy(true)
    const { error } = await supabase.from('polls').insert({
      question: question.trim(),
      option_a: optionA.trim(),
      option_b: optionB.trim(),
    })
    if (error) {
      setError(error.message)
    } else {
      setQuestion('')
      setOptionA('')
      setOptionB('')
      setFieldErrors({})
      await loadPolls()
    }
    setBusy(false)
  }

  async function deletePoll(id: string) {
    const { error } = await supabase.from('polls').delete().eq('id', id)
    if (error) setError(error.message)
    else await loadPolls()
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between text-sm text-neutral-500">
        <span>
          Signed in as <span className="text-black">{email}</span>
        </span>
        <button
          type="button"
          onClick={() => supabase.auth.signOut()}
          className="underline underline-offset-4 hover:text-black"
        >
          Sign out
        </button>
      </div>

      <Card className="border-neutral-200 shadow-none">
        <CardHeader>
          <CardTitle className="text-lg">Create a poll</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={createPoll} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="question">Question</Label>
              <Input
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Roti or Dal?"
                maxLength={POLL_LIMITS.question.max}
                aria-invalid={!!fieldErrors.question}
              />
              <FieldError message={fieldErrors.question} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="a">Option A</Label>
                <Input
                  id="a"
                  value={optionA}
                  onChange={(e) => setOptionA(e.target.value)}
                  placeholder="Roti"
                  maxLength={POLL_LIMITS.option.max}
                  aria-invalid={!!fieldErrors.optionA}
                />
                <FieldError message={fieldErrors.optionA} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="b">Option B</Label>
                <Input
                  id="b"
                  value={optionB}
                  onChange={(e) => setOptionB(e.target.value)}
                  placeholder="Dal"
                  maxLength={POLL_LIMITS.option.max}
                  aria-invalid={!!fieldErrors.optionB}
                />
                <FieldError message={fieldErrors.optionB} />
              </div>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={busy} className="w-fit">
              {busy ? 'Creating…' : 'Create poll'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-neutral-500">
          Existing polls ({polls.length})
        </h2>
        {polls.length === 0 ? (
          <p className="text-sm text-neutral-400">No polls yet.</p>
        ) : (
          polls.map((poll) => (
            <div
              key={poll.id}
              className="flex items-center justify-between rounded-lg border border-neutral-200 p-4"
            >
              <div>
                <p className="font-medium">{poll.question}</p>
                <p className="text-sm text-neutral-500">
                  {poll.option_a} vs {poll.option_b}
                </p>
              </div>
              <button
                type="button"
                onClick={() => deletePoll(poll.id)}
                className="text-sm text-neutral-400 underline underline-offset-4 hover:text-destructive"
              >
                delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
