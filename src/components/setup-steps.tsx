import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type Category =
  | 'Concept'
  | 'Frontend'
  | 'Backend'
  | 'Security'
  | 'Testing'
  | 'DevOps'

// A subtle tint per layer so the category reads at a glance without shouting
// over the black-on-white design.
const categoryStyles: Record<Category, string> = {
  Concept: 'border-neutral-200 bg-neutral-100 text-neutral-600',
  Frontend: 'border-blue-200 bg-blue-50 text-blue-700',
  Backend: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  Security: 'border-rose-200 bg-rose-50 text-rose-700',
  Testing: 'border-violet-200 bg-violet-50 text-violet-700',
  DevOps: 'border-amber-200 bg-amber-50 text-amber-700',
}

type Step = {
  n: string
  tag: Category
  title: string
  blurb: string
  commands?: string[]
  manual?: string[]
  notes?: { title: string; body: string }[]
  link?: { label: string; href: string }
}

const steps: Step[] = [
  {
    n: '00',
    tag: 'Concept',
    title: 'The problem statement',
    blurb:
      'This project exists to settle one very important national question through mass polling — collecting real votes from as many people as possible so the answer is backed by data, not opinion.',
    notes: [
      {
        title: 'The question',
        body: 'Morisien ki pli content : roti ou dal puri?',
      },
    ],
  },
  {
    n: '01',
    tag: 'Frontend',
    title: 'Scaffold the project with Vite',
    blurb:
      'Bootstrapped a React + TypeScript app using Vite for instant dev server and fast builds.',
    commands: ['pnpm create vite'],
    link: { label: 'vite.dev/guide', href: 'https://vite.dev/guide/' },
  },
  {
    n: '02',
    tag: 'Frontend',
    title: 'Add styling with Tailwind & shadcn/ui',
    blurb:
      'Installed Tailwind CSS v4 and initialised shadcn/ui for a set of accessible, ready-to-use components.',
    commands: [
      'pnpm install tailwindcss @tailwindcss/vite',
      'pnpm dlx shadcn@latest init --preset [CODE] --template vite',
    ],
    notes: [
      {
        title: 'Following along?',
        body: '[CODE] is a placeholder for a shadcn registry preset (it sets the theme). If you just want the defaults, run "pnpm dlx shadcn@latest init" with no preset and answer the prompts. Full setup instructions are in the README.',
      },
    ],
    link: { label: 'ui.shadcn.com', href: 'https://ui.shadcn.com' },
  },
  {
    n: '03',
    tag: 'Backend',
    title: 'Set up Supabase for the voting backend',
    blurb:
      'Added Supabase as the backend. Each poll is one question with two either/or choices; every vote is a row pointing at option A or B.',
    commands: ['pnpm install @supabase/supabase-js'],
    manual: [
      'Created a new project on supabase.com and grabbed the Project URL + anon key from Settings → API.',
      'Ran supabase/schema.sql in the SQL Editor to create the polls and votes tables.',
      'Enabled Row Level Security: polls & votes are public to read, anyone can insert a vote.',
    ],
    notes: [
      {
        title: 'What is the anon key?',
        body: "It's the public address to the database that ships in the app. Think of it like a shop's opening hours posted on the door: anyone can read it, and it only lets people do what the shop already allows — here, read the polls and drop a vote in the box. It is meant to be public. The keys to the safe (the service_role key) stay hidden on the server.",
      },
      {
        title: 'Keeping keys out of git',
        body: 'The URL and anon key live in .env as VITE_ vars. .env is gitignored so real keys are never committed — only .env.example (with placeholders) is tracked.',
      },
    ],
    link: {
      label: 'supabase.com/docs',
      href: 'https://supabase.com/docs',
    },
  },
  {
    n: '04',
    tag: 'Security',
    title: 'Build a protected admin route',
    blurb:
      'Added a /admin route where polls are created. Protection is enforced in two layers so no visitor can reach it.',
    commands: ['pnpm install react-router-dom'],
    manual: [
      'Created an admin user in the Supabase dashboard (Authentication → Users) and turned public sign-ups off.',
      'The /admin route checks for a live auth session — no session shows a login form, never the poll editor.',
      'RLS on the database only lets authenticated users insert polls, so the guard holds even if the UI is bypassed.',
      'The poll form validates input (required fields, length limits, distinct choices) before any request is sent.',
    ],
    notes: [
      {
        title: 'Two layers, not one',
        body: 'The UI gate is convenience; the real lock is Row Level Security. The public anon key is not authenticated, so the database itself rejects any poll creation from a visitor.',
      },
      {
        title: 'Validate on the client, enforce on the server',
        body: 'Form validation gives fast feedback, but a determined user can bypass it. The same length limits are re-checked by CHECK constraints in the database, so malformed or oversized polls are rejected no matter how the request arrives — defense in depth.',
      },
    ],
    link: {
      label: 'supabase.com/docs/guides/auth',
      href: 'https://supabase.com/docs/guides/auth',
    },
  },
  {
    n: '05',
    tag: 'Frontend',
    title: 'Build the public voting UI',
    blurb:
      'Added the vote panel visitors actually use: pick roti or dal puri, then see live results as a bar chart. All of it runs on the public anon key.',
    manual: [
      'Reads polls and vote tallies through the anon key — safe because RLS only exposes what the public is allowed to see.',
      'Casting a vote is an insert-only call; nobody can read personal data, edit, or delete through the client.',
      'Never trust the browser: the anon key is public by design, so every rule is enforced by the database, not the UI.',
    ],
    notes: [
      {
        title: 'Safe API calls to the backend',
        body: 'The client only ever holds the public anon key and only makes the minimal calls it needs. The service_role key stays server-side and out of the bundle. Row Level Security is the single source of truth for who can do what.',
      },
    ],
    link: {
      label: 'supabase.com/docs/guides/database/postgres/row-level-security',
      href: 'https://supabase.com/docs/guides/database/postgres/row-level-security',
    },
  },
  {
    n: '06',
    tag: 'Testing',
    title: 'Add tests with Vitest',
    blurb:
      'Set up Vitest — the Vite-native test runner — with React Testing Library. It reuses the existing Vite config, so the @/ alias, TypeScript and JSX just work, with a Jest-compatible API.',
    commands: [
      'pnpm add -D vitest @testing-library/react @testing-library/jest-dom jsdom',
      'pnpm test',
    ],
    manual: [
      'Integration test: the vote flow with Supabase mocked — tap a choice, assert the insert fired and results appear, all offline.',
    ],
    notes: [
      {
        title: 'Next: run them in CI',
        body: 'These tests are the foundation for a CI/CD pipeline — the plan is to run pnpm test automatically on every push so a broken change never reaches main.',
      },
    ],
    link: { label: 'vitest.dev', href: 'https://vitest.dev' },
  },
  {
    n: '07',
    tag: 'DevOps',
    title: 'Run the tests in CI with GitHub Actions',
    blurb:
      'Added a GitHub Actions workflow that lints, builds and runs the test suite automatically on every push to main and every pull request — so a broken change is caught before it merges.',
    manual: [
      'Committed .github/workflows/ci.yml — GitHub picks up any workflow in that folder automatically, no dashboard setup needed.',
      'The job installs with a frozen lockfile, then runs pnpm lint, pnpm build and pnpm test in order; any failure fails the check.',
      'Pinned the pnpm and Node versions so the pipeline runs the exact same toolchain as local.',
    ],
    notes: [
      {
        title: 'No secrets needed',
        body: 'The tests mock Supabase and the build never runs app code, so CI needs no API keys. The gitignored .env stays on local machines only — the pipeline is fully self-contained.',
      },
      {
        title: 'Make it a required check',
        body: 'On GitHub, add a branch protection rule on main requiring the CI check to pass before merging. Now green tests are not a suggestion — they are the gate.',
      },
    ],
    link: {
      label: 'docs.github.com/actions',
      href: 'https://docs.github.com/actions',
    },
  },
  {
    n: '08',
    tag: 'DevOps',
    title: 'Pre-production checks before shipping',
    blurb:
      'A final sweep before pushing to prod: strip dead weight, confirm nothing secret leaks, keep the conventions tidy and make sure it holds up on a phone.',
    manual: [
      'Redundant code & assets: removed unreferenced files (stray SVGs); the strict TypeScript build already fails on any unused variable or import.',
      'Unused packages: audited dependencies against real imports and dropped lucide-react, which was installed but never used.',
      'Secrets: .env is gitignored and untracked, no keys are hardcoded in the source, and only the public anon key ever reaches the browser.',
      'Naming: files use kebab-case, folders stay lowercase, and commits follow one convention so the history reads as clean steps.',
      'Responsive: layout uses max-width containers and relative units, long commands wrap instead of overflowing, and it reflows down to phone widths.',
    ],
    notes: [
      {
        title: 'The point of a pre-flight',
        body: 'None of these are new features — they are the difference between “it works on my machine” and something you are willing to put in front of real users. Cheap to do now, expensive to fix after launch.',
      },
    ],
  },
]

function CommandLine({ cmd }: { cmd: string }) {
  return (
    <div className="flex items-start gap-2 font-mono text-sm text-neutral-900">
      <span aria-hidden className="select-none text-neutral-400">
        $
      </span>
      <code className="whitespace-pre-wrap break-all bg-transparent p-0">
        {cmd}
      </code>
    </div>
  )
}

function StepCard({ step }: { step: Step }) {
  return (
    <Card className="border-neutral-200 bg-white text-black shadow-none">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Badge
              variant="outline"
              className="border-neutral-300 font-mono text-neutral-500"
            >
              {step.n}
            </Badge>
            <CardTitle className="text-lg text-black">{step.title}</CardTitle>
          </div>
          <Badge
            variant="outline"
            className={`shrink-0 ${categoryStyles[step.tag]}`}
          >
            {step.tag}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p className="text-sm text-neutral-600">{step.blurb}</p>

        {step.commands && (
          <div className="flex flex-col gap-2 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
            {step.commands.map((cmd) => (
              <CommandLine key={cmd} cmd={cmd} />
            ))}
          </div>
        )}

        {step.manual && (
          <ol className="flex flex-col gap-2 text-sm text-neutral-600">
            {step.manual.map((item, i) => (
              <li key={item} className="flex gap-2">
                <span className="font-mono text-neutral-400">{i + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        )}

        {step.notes?.map((note) => (
          <div
            key={note.title}
            className="rounded-lg border border-neutral-200 border-l-2 border-l-black bg-neutral-50 p-4"
          >
            <p className="mb-1 text-sm font-medium text-black">{note.title}</p>
            <p className="text-sm text-neutral-600">{note.body}</p>
          </div>
        ))}

        {step.link && (
          <a
            href={step.link.href}
            target="_blank"
            rel="noreferrer"
            className="w-fit font-mono text-xs text-neutral-500 underline underline-offset-4 hover:text-black"
          >
            {step.link.label} ↗
          </a>
        )}
      </CardContent>
    </Card>
  )
}

export function SetupSteps() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 pb-16 pt-8 text-left">
      <p className="mb-2 font-mono text-xs tracking-widest text-neutral-500 uppercase">
        Setup phase
      </p>
      <h2 className="mb-10 text-2xl font-semibold text-black">
        How this project was built
      </h2>

      <div className="flex flex-col gap-6">
        {steps.map((step) => (
          <StepCard key={step.n} step={step} />
        ))}
      </div>
    </section>
  )
}
