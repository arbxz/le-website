import { Link } from 'react-router-dom'
import { VotePanel } from '@/components/vote-panel'
import { SetupSteps } from '@/components/setup-steps'
import { RepoCta } from '@/components/repo-cta'

export function Home() {
  return (
    <main className="min-h-screen w-full bg-white text-black">
      <div className="mx-auto text-right w-full max-w-3xl px-6 py-6">
        <Link
          to="/admin"
          className="font-mono text-xs text-neutral-500 underline underline-offset-4 hover:text-black"
        >
          admin →
        </Link>
      </div>
      <VotePanel />
      <div className="mx-auto w-full max-w-3xl px-6">
        <hr className="border-neutral-200" />
      </div>
      <SetupSteps />
      <RepoCta />
    </main>
  )
}
