const REPO_URL = 'https://github.com/arbxz/le-website'
const LINKEDIN_URL =
  'https://www.linkedin.com/in/arbaaz-mowlabucus-15bb17160/'

// Small self-contained brand marks (no icon library needed).
function GithubMark() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

function LinkedinMark() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
      <path d="M3.6 5.3H.9V15h2.7V5.3ZM2.25.9a1.57 1.57 0 1 0 0 3.14 1.57 1.57 0 0 0 0-3.14ZM15 8.9c0-2.5-1.34-3.66-3.13-3.66-1.44 0-2.09.79-2.45 1.35V5.3H6.72c.04.76 0 9.7 0 9.7h2.7V9.58c0-.24.02-.49.09-.66.2-.48.63-.98 1.37-.98.97 0 1.35.74 1.35 1.82V15H15V8.9Z" />
    </svg>
  )
}

export function RepoCta() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 pb-2">
      <div className="flex flex-col gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="text-black">
            <GithubMark />
          </span>
          <div>
            <p className="font-medium text-black">Build it yourself</p>
            <p className="text-sm text-neutral-600">
              The full source, one commit per step. Clone it and follow the
              README.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs whitespace-nowrap text-neutral-500 transition-colors hover:text-black"
          >
            <GithubMark />
            GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs whitespace-nowrap text-neutral-500 transition-colors hover:text-black"
          >
            <LinkedinMark />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
