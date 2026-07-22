import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type Step = {
  n: string
  title: string
  blurb: string
  commands?: string[]
  manual?: string[]
  note?: { title: string; body: string }
  link?: { label: string; href: string }
}

const steps: Step[] = [
  {
    n: '01',
    title: 'Scaffold the project with Vite',
    blurb:
      'Bootstrapped a React + TypeScript app using Vite for instant dev server and fast builds.',
    commands: ['pnpm create vite'],
    link: { label: 'vite.dev/guide', href: 'https://vite.dev/guide/' },
  },
  {
    n: '02',
    title: 'Add styling with Tailwind & shadcn/ui',
    blurb:
      'Installed Tailwind CSS v4 and initialised shadcn/ui for a set of accessible, ready-to-use components.',
    commands: [
      'pnpm install tailwindcss @tailwindcss/vite',
      'pnpm dlx shadcn@latest init --preset [CODE] --template vite',
    ],
    link: { label: 'ui.shadcn.com', href: 'https://ui.shadcn.com' },
  },
  {
    n: '03',
    title: 'Set up Supabase for the voting backend',
    blurb:
      'Added Supabase as the backend. Each poll is one question with two either/or choices; every vote is a row pointing at option A or B.',
    commands: ['pnpm install @supabase/supabase-js'],
    manual: [
      'Created a new project on supabase.com and grabbed the Project URL + anon key from Settings → API.',
      'Ran supabase/schema.sql in the SQL Editor to create the polls and votes tables.',
      'Enabled Row Level Security: polls & votes are public to read, anyone can insert a vote.',
    ],
    note: {
      title: 'Keeping keys out of git',
      body: 'The URL and anon key live in .env as VITE_ vars. .env is gitignored so real keys are never committed — only .env.example (with placeholders) is tracked.',
    },
    link: {
      label: 'supabase.com/docs',
      href: 'https://supabase.com/docs',
    },
  },
  {
    n: '04',
    title: 'Build a protected admin route',
    blurb:
      'Added a /admin route where polls are created. Protection is enforced in two layers so no visitor can reach it.',
    commands: ['pnpm install react-router-dom'],
    manual: [
      'Created an admin user in the Supabase dashboard (Authentication → Users) and turned public sign-ups off.',
      'The /admin route checks for a live auth session — no session shows a login form, never the poll editor.',
      'RLS on the database only lets authenticated users insert polls, so the guard holds even if the UI is bypassed.',
    ],
    note: {
      title: 'Two layers, not one',
      body: 'The UI gate is convenience; the real lock is Row Level Security. The public anon key is not authenticated, so the database itself rejects any poll creation from a visitor.',
    },
    link: {
      label: 'supabase.com/docs/guides/auth',
      href: 'https://supabase.com/docs/guides/auth',
    },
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
        <div className="flex items-center gap-3">
          <Badge
            variant="outline"
            className="border-neutral-300 font-mono text-neutral-500"
          >
            {step.n}
          </Badge>
          <CardTitle className="text-lg text-black">{step.title}</CardTitle>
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

        {step.note && (
          <div className="rounded-lg border border-neutral-200 border-l-2 border-l-black bg-neutral-50 p-4">
            <p className="mb-1 text-sm font-medium text-black">
              {step.note.title}
            </p>
            <p className="text-sm text-neutral-600">{step.note.body}</p>
          </div>
        )}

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
