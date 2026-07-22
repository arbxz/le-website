import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type Step = {
  n: string
  title: string
  blurb: string
  commands: string[]
  link: { label: string; href: string }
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

export function SetupSteps() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16 text-left">
      <p className="mb-2 font-mono text-xs tracking-widest text-neutral-500 uppercase">
        Setup phase
      </p>
      <h2 className="mb-10 text-2xl font-semibold text-black">
        How this project was built
      </h2>

      <div className="flex flex-col gap-6">
        {steps.map((step) => (
          <Card
            key={step.n}
            className="border-neutral-200 bg-white text-black shadow-none"
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className="border-neutral-300 font-mono text-neutral-500"
                >
                  {step.n}
                </Badge>
                <CardTitle className="text-lg text-black">
                  {step.title}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="text-sm text-neutral-600">{step.blurb}</p>

              <div className="flex flex-col gap-2 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
                {step.commands.map((cmd) => (
                  <CommandLine key={cmd} cmd={cmd} />
                ))}
              </div>

              <a
                href={step.link.href}
                target="_blank"
                rel="noreferrer"
                className="w-fit font-mono text-xs text-neutral-500 underline underline-offset-4 hover:text-black"
              >
                {step.link.label} ↗
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
