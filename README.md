# le-website — a step-by-step voting app

A tiny full-stack demo built for a presentation. It answers one very important
national question through mass polling:

> **Morisien ki pli content : roti ou dal puri?**
> _(Which do Mauritians love more — roti, or dal puri?)_

Visitors vote between two choices and watch the results as a bar chart. An admin
can log in to create new polls. The whole thing is built in small, numbered
commits — each one is a single step you can check out and run on its own (see
[Explore it step by step](#explore-it-step-by-step)).

It's meant to be readable: if you're a student who wants to see how a modern
React + database app fits together, clone it and poke around.

---

## Tech stack

| Layer      | Tool |
|------------|------|
| Build tool | [Vite](https://vite.dev) |
| UI         | [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org) |
| Styling    | [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) |
| Backend    | [Supabase](https://supabase.com) (Postgres + Auth) |
| Routing    | [React Router](https://reactrouter.com) |
| Tests      | [Vitest](https://vitest.dev) + React Testing Library |
| CI         | GitHub Actions |

---

## Prerequisites

Install these first — the project won't run without them:

1. **[Node.js](https://nodejs.org) 22 or newer.** Check with `node -v`.
2. **[Git](https://git-scm.com).** Check with `git --version`.
3. **pnpm** (the package manager this project uses). The easiest way, once you
   have Node, is via Corepack:
   ```bash
   corepack enable pnpm
   ```
   or install it globally:
   ```bash
   npm install -g pnpm
   ```
   Check with `pnpm -v`.

You'll also need a **free [Supabase](https://supabase.com) account** for the
backend (step 3 below).

---

## Quick start

```bash
# 1. Clone the repo
git clone https://github.com/arbxz/le-website.git
cd le-website

# 2. Install dependencies
pnpm install

# 3. Set up your environment variables (see next section)
cp .env.example .env   # then fill in your Supabase values

# 4. Start the dev server
pnpm dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

> **Heads up:** the app will show an error until you've filled in your Supabase
> keys in `.env`. That's expected — do the next section first.

---

## Setting up the backend (Supabase)

The app needs its own database. It takes ~5 minutes.

1. **Create a project** at [supabase.com/dashboard](https://supabase.com/dashboard)
   → _New project_. Pick a name, a strong database password, and a nearby region.

2. **Create the tables.** Open the **SQL Editor**, paste the contents of
   [`supabase/schema.sql`](supabase/schema.sql), and click **Run**. This creates
   the `polls` and `votes` tables and their security rules.

3. **Get your keys.** Go to **Project Settings → API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon / public** key → `VITE_SUPABASE_ANON_KEY`

   Paste both into your `.env` file. (The `anon` key is safe to expose — see
   [How the security works](#how-the-security-works).)

4. **Create an admin user** so you can log in and add polls:
   **Authentication → Users → Add user.** Give it an email + password, and make
   sure it's confirmed (check "Confirmed at" has a timestamp, or use auto-confirm).

5. **Lock down sign-ups** so nobody else can make an admin account:
   **Authentication → Sign In / Providers → Email** → turn off
   "Allow new users to sign up".

Restart `pnpm dev` after editing `.env` so Vite picks up the new values.

Now visit `/admin`, log in with the user you created, and add your first poll
(e.g. _Roti_ vs _Dal puri_). It'll appear on the home page for everyone to vote on.

---

## Available scripts

```bash
pnpm dev          # start the dev server with hot reload
pnpm build        # type-check and build for production
pnpm preview      # preview the production build locally
pnpm test         # run the test suite once
pnpm test:watch   # run tests in watch mode
pnpm lint         # lint the code with oxlint
```

---

## Project structure

```text
src/
  components/
    ui/              shadcn/ui components (button, card, input, …)
    setup-steps.tsx  the "how this was built" section on the home page
    vote-panel.tsx   the public voting UI + live results
  lib/
    supabase.ts      the Supabase client + data types
    use-session.ts   tracks the logged-in admin session
    results.ts       the vote-percentage helper (unit-tested)
  pages/
    home.tsx         public page: vote panel + build steps
    admin.tsx        protected page: log in and create polls
supabase/
  schema.sql         the database tables + security rules
```

---

## How the security works

The key idea: **never trust the browser**. Every rule is enforced by the
database, not the UI.

- The app ships with the Supabase **anon key**, which is *public by design* — it
  gets bundled into the JavaScript every visitor downloads. That's fine.
- What actually protects the data is **Row Level Security (RLS)**: the database
  only allows reading polls/votes and inserting a vote. Creating polls requires a
  logged-in admin — so even if someone bypassed the `/admin` page, the database
  itself would reject them.
- The powerful **`service_role`** key is *never* used in this app and should
  never be given a `VITE_` prefix (that would leak it into the browser).

`.env` is gitignored, so your real keys are never committed. Only
`.env.example` (with placeholders) is tracked.

---

## Explore it step by step

The git history is one commit per build step. In the demo repo each step is
tagged, so you can jump straight to any stage and run it:

```bash
git switch --detach step1   # the very first Vite project
git switch --detach step4   # after Supabase was added
git switch main             # back to the finished app
```

Keep `pnpm dev` running and the browser reloads as you jump between steps.
Restart the dev server when you cross a step that changes config (e.g. `step2`,
which adds Tailwind).

If your clone doesn't have the tags, you can see the steps with `git log --oneline`
and check out any commit hash directly.

---

## Deploying

Any static host works (the app is a Vite SPA). The easiest route is to **connect
your GitHub repo directly** to a host like **Netlify** or **Vercel** — then you
never build or upload anything by hand. The host clones the repo, runs the build
in the cloud, and republishes automatically **on every push** (continuous
deployment). Push to `main`, and a minute later the live site is updated.

When you connect the repo, set:

- Build command: `pnpm build`
- Publish directory: `dist`
- Environment variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
  **Do not** mark them as "secret" — they're `VITE_` vars that end up in the
  public bundle, and Netlify's secret scanner will fail the build if you do.

(You *can* still build locally with `pnpm build` and drag-and-drop the `dist`
folder, but connecting GitHub is less work and stays in sync with your commits.)

---

## Author

Built by **Arbaaz Mowlabucus** —
[LinkedIn](https://www.linkedin.com/in/arbaaz-mowlabucus-15bb17160/).

## License

Built for educational / presentation purposes. Feel free to learn from it.
