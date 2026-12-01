<div align="center">

# WebDev Path

**A free, open-source LMS that takes complete beginners from their first HTML tag to their first developer job in 24 weeks: a course player with short video lessons, coding challenges, quizzes, graded projects and a career hub.**

[![CI](https://github.com/osamaayub/webdev-path-lms/actions/workflows/ci.yml/badge.svg)](https://github.com/osamaayub/webdev-path-lms/actions/workflows/ci.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-14213D)
![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3A57E8)
![Lighthouse](https://img.shields.io/badge/Lighthouse-95%2B%20%C2%B7%20100%20a11y%20%C2%B7%20100%20SEO-0F9D58)
![License: MIT](https://img.shields.io/badge/license-MIT-E9A800)

[Live demo](https://webdev-path-lms.vercel.app) · [**Watch the build on YouTube**](https://youtu.be/tfDM6Cksqus) · [Features](#features) · [Screenshots](#screenshots) · [Quick start](#quick-start) · [Architecture](#architecture) · [Roadmap](#roadmap)

<img src="docs/screenshots/home.jpg" alt="WebDev Path home page" width="900">

</div>

## Why it exists

Most beginners don't fail from lack of material. They fail because there's too much of it and no clear order. WebDev Path gives one route, one week at a time, with short lessons, hands-on practice and a real project at the end of every module.

| | |
| --- | --- |
| **6 modules** | Foundations, JavaScript, React, TypeScript and Next.js, Backend and databases, AI and careers |
| **24 weeks, 220 lessons** | Every week is a playlist: overview, 2 to 5 videos, reading, practice, coding challenges, a build task and a quiz |
| **81 videos** | From the [@osamaayubdev](https://www.youtube.com/@osamaayubdev) channel plus credited free lessons from well-known teachers |
| **19 coding challenges** | Auto-checked in the browser, from FizzBuzz to debounce and interview questions |
| **6 portfolio projects** | Build plan, requirements checklist, submission and a grade with written feedback |
| **Career hub** | Resume, personal branding, job search, companies, Upwork and interview prep |

## Live demo

**[webdev-path-lms.vercel.app](https://webdev-path-lms.vercel.app)**, deployed on Vercel with a Neon Postgres database. Sign in with GitHub, Google or email to save progress, take the quizzes and submit projects. Every push to `main` redeploys automatically.

## Features

**Course player**
- **Short lessons:** every week is split into lessons, each with its own page: Overview, one lesson per video, Key concepts and reading, Hands-on practice, one lesson per coding challenge, Build it and the Weekly quiz.
- **Course content sidebar:** every module, week and lesson with icons, durations, ticks and overall progress. The current week is open and the current lesson stays in view. On phones it folds into a drawer.
- **Complete and continue:** mark a lesson done and go to the next one. Quiz and challenge lessons tick themselves when passed or solved.
- **2 to 5 videos every week (81 in total):** WebDev Path videos first, then free lessons from Web Dev Simplified, Kevin Powell, Fireship, Traversy Media, Codevolution, Net Ninja, Vercel, Academind and others, credited under every video. Each was checked as public and embeddable. Loaded from youtube-nocookie only when you press play. Bunny Stream is supported for self-hosted recordings.
- **Weekly quizzes:** 120 questions, 5 per week, graded on the server. Score 4 of 5 to complete the week. Wrong answers come back with an explanation.
- **Route map:** the whole course drawn as a transit line. Each week fills with colour when you pass it.

**Practice**
- **Coding challenges:** 19 JavaScript challenges tied to the weeks they practise. Write code in the browser and press Run; automatic tests check it in a sandboxed iframe. Hints unlock one at a time and the solution unlocks after your first run.
- **Playground:** HTML, CSS and JavaScript editors with a live preview, a console, 6 starter templates and a download as index.html.
- **6 graded projects:** tick the requirements, submit your GitHub repo and live link, and get a grade out of 100 with written feedback. Resubmit after "changes requested". 12 quick practice builds warm you up.

**Career**
- **Career hub:** guides for an ATS-friendly resume, personal branding (GitHub, LinkedIn, portfolio), a job search system, Upwork freelancing and interview preparation. Checklists save as you tick, and templates (proposals, referral messages, a profile README) copy in one click.
- **Interview bank:** 30 questions with answers across HTML and CSS, JavaScript, React, Next.js and backend, and behavioural rounds.
- **Companies:** job boards, freelance platforms, Pakistan-based software companies and remote-first companies.
- **Certificate:** printable once all 24 quizzes are passed and all 6 projects are approved.

**Accounts and design**
- **Sign up and sign in** with email and password, Google or GitHub. Passwords are hashed with scrypt and sign-ins are rate limited. Progress follows you to any device.
- **Design:** a near-black navy theme with a sky-blue accent, frosted cards and warm yellow-to-orange calls to action. Light theme one click away, with no flash on load.
- **My course, Quizzes, My submissions and Video lessons** pages, plus a privacy page and self-service account deletion.

**For reviewers (admins)**
- **Review dashboard at `/admin`:** stats (learners, in review, approved, weeks completed, quiz attempts), filter by status, oldest first, approve or request changes with a grade and feedback.
- Admins are an email allowlist (`ADMIN_EMAILS`); everyone else gets a 404.

**Engineering**
- **Next.js 16 App Router** with Partial Prerendering: all course pages (320 of them) are static HTML on the CDN. Personal data loads from one private `/api/me` call.
- **Neon Postgres + Drizzle ORM** with SQL migrations applied on every deploy. node-postgres pool attached to Vercel Fluid compute, as Neon recommends.
- **Auth.js v5** (GitHub, Google) with the Drizzle adapter and signed JWT session cookies.
- **Server Actions** for every write: authenticate, validate with Zod against the course content, rate-limit, then touch only the caller's rows.
- **Security:** strict CSP, HSTS, no framing, server-graded quizzes, sandboxed code runner (opaque-origin iframe, no eval), allowlisted admins, open-redirect-safe sign-in, structured logs without secrets. See [SECURITY.md](SECURITY.md).
- **Tests:** 60 Vitest tests, including server actions against a real Postgres (PGlite) with migrations, every challenge solution run against its tests, and the lesson structure; plus a Playwright end-to-end run of the learner and reviewer flow.
- **SEO:** every page has its own title, description, canonical URL and Open Graph / Twitter card with a generated share image (one per lesson, challenge and career guide). Structured data: Course, WebSite and FAQPage on the home page, BreadcrumbList on every lesson, module, project, challenge and guide, and LearningResource on each lesson. Sitemap with every public page and video lesson, robots rules that keep account pages and the API out, a web manifest, real 404s and noindex on personal pages.
- **Error handling:** an error page that keeps the app shell and offers Try again, a last-resort global error screen, a helpful 404, and a safe wrapper for every Server Action call so a lost connection or an old tab shows a clear message instead of crashing. Server Actions log internals and return friendly errors; an offline banner explains why saves pause.
- **Accessibility:** landmarks, labelled forms, keyboard support, visible focus, reduced motion.

## Screenshots

| My course | A weekly lesson |
| --- | --- |
| <img src="docs/screenshots/progress.jpg" alt="My course page with sidebar, welcome card, roadmap video banner and module rows" width="440"> | <img src="docs/screenshots/lesson.jpg" alt="Lesson page with the video player on the left and the course modules panel on the right" width="440"> |

| A module | A project brief |
| --- | --- |
| <img src="docs/screenshots/phase.jpg" alt="Module page with progress and a list of weekly lessons" width="440"> | <img src="docs/screenshots/project.jpg" alt="Project page with requirement checklist and submission form" width="440"> |

<p align="center"><img src="docs/screenshots/mobile.jpg" alt="Module page on a phone" width="260"></p>

## Quick start

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/osamaayub/webdev-path-lms.git
cd webdev-path-lms
npm install
npm run dev
```

Open http://localhost:3000. The course works with no environment variables (read-only).

To try accounts, quizzes and grading locally without any cloud services:

```bash
cp .env.example .env.local
# then set in .env.local:
#   DATABASE_URL=pglite:///tmp/webdev-path-db   (real Postgres in WASM, outside the repo)
#   AUTH_SECRET=<output of: npx auth secret>
#   AUTH_DEV_LOGIN=1                             (email-only login, dev only)
#   ADMIN_EMAILS=you@example.com
npm run db:migrate
npm run dev
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Production build and server |
| `npm run check` | Lint, type-check and tests (what CI runs, plus `build`) |
| `npm test` | Vitest unit tests |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run db:generate` | Create a SQL migration from changes to `src/server/db/schema.ts` |
| `npm run db:migrate` | Apply migrations (also runs automatically before `build`) |

### Environment variables

| Name | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | For accounts | Neon pooled URL. Set by the Neon integration on Vercel. |
| `DATABASE_URL_UNPOOLED` | Recommended | Neon direct URL, used for migrations. Set by the integration. |
| `AUTH_SECRET` | For accounts | Signs session cookies. `npx auth secret` |
| `AUTH_GITHUB_ID` / `AUTH_GITHUB_SECRET` | One provider | GitHub OAuth app |
| `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` | One provider | Google OAuth client |
| `ADMIN_EMAILS` | For reviewing | Comma-separated reviewer emails |
| `AUTH_DEV_LOGIN` | No | `1` enables an email-only login in development. Ignored in production. |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL for SEO tags and the sitemap. Defaults to the Vercel production URL. |

Without a database and a provider the site stays fully readable and shows "Accounts are being set up" where personal features would be. See `.env.example` for where each value comes from.

## Architecture

```
src/
  content/            The course as typed data: phases, lessons, projects, quizzes
  server/             Server-only code
    db/               Drizzle schema + client (Neon in prod, PGlite locally)
    auth.ts           Auth.js config: providers, adapter, admin allowlist
    viewer.ts         getViewer / requireUser / requireAdmin
    learner.ts        All queries, scoped to the signed-in user's id
    logger.ts, action-result.ts
  features/
    progress/         model.ts (pure rules + Zod), actions.ts (server actions), store.ts (client cache of /api/me)
    quiz/             The weekly quiz
    projects/         Checklist, submission form, status badge
    admin/            Review form + action
    auth/             Sign-in/out/delete actions, account menu, sign-in prompt
    route/            The route map
  app/                Routes: home, /learn/..., /projects/..., /sign-in, /admin, /security, /api/me, /api/auth
  proxy.ts            Real 404 for unknown lesson, line or project URLs
drizzle/              SQL migrations
scripts/migrate.mjs   Applies migrations before each build
test/                 Content, grading, validation and server-action tests
```

```mermaid
flowchart LR
  C[src/content<br/>lessons, quizzes, projects] -->|build| P[Static pages on CDN]
  P --> B[Browser]
  B -->|GET /api/me| A[Route handler]
  B -->|Server Actions<br/>quiz, checklist, submit, review| SA[Auth + Zod + rate limit]
  A --> L[learner.ts]
  SA --> L
  L --> DB[(Neon Postgres)]
  B -->|OAuth| GH[GitHub / Google]
```

Design decisions, the request flow and the plan for accounts: **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.

### Design system

| Token | Value | Used for |
| --- | --- | --- |
| Theme | CSS variables in `globals.css` (`--paper`, `--card`, `--ink`, `--muted`, `--brand`, `--brand-2`) | Dark navy by default, light theme via `data-theme="light"` |
| Brand gradient | `--brand` to `--brand-2` (blue to violet) | Primary buttons, icon tiles, progress bars |
| Status | `--ok`, `--warn`, `--bad` | Approved, in review, changes requested |
| Line colours | `#E4572E` `#E9A800` `#139A98` `#3A57E8` `#7B2CBF` `#0F9D58` | One per module, so you always know where you are |
| Type | Geist (self-hosted variable font) | Headings and body |

## Editing the course

All content lives in `src/content`:

- Add or edit a week in `phases.ts`, or a project in `projects.ts`.
- Pages, navigation, the route map, the sitemap and 404 handling update automatically.
- `npm test` fails if weeks skip or repeat, a slug is duplicated, a phase points to a missing project, or a resource isn't `https`.

## Deploy

1. Import the repo on [Vercel](https://vercel.com/new).
2. In Vercel, **Storage / Integrations → Neon → Link existing account**, pick this project. It sets `DATABASE_URL` and `DATABASE_URL_UNPOOLED`.
3. Create a GitHub OAuth app (and optionally a Google client) with the callback URLs from `.env.example`.
4. Add `AUTH_SECRET`, the provider IDs and secrets (as **Secret** type), and `ADMIN_EMAILS` in Project → Settings → Environment Variables.
5. Redeploy. Migrations run before the build, so the tables are created automatically.

## Roadmap

- [x] Accounts and cloud progress (Auth.js + Neon Postgres)
- [x] Weekly quizzes graded on the server
- [x] Graded project reviews with feedback
- [ ] Email when a project is reviewed
- [x] In-browser coding challenges and playground
- [x] Career hub: resume, branding, job search, Upwork, interview prep
- [ ] Sync solved challenges and career checklists to the account
- [x] Video lessons embedded from [YouTube](https://www.youtube.com/@osamaayubdev)
- [x] Course player with short lessons and 2 to 5 videos per week
- [ ] Record WebDev Path videos for every lesson
- [x] Certificate when all 24 weeks are passed and all six projects are approved
- [x] Dark and light theme

## Contributing

Issues and pull requests are welcome. Please run `npm run check` before opening a PR.

## Author

Built by **[Osama Ayub](https://osamaayubdev.vercel.app/)**, full-stack developer (React, Next.js, Node.js, AI integration).
Need a web app, dashboard or AI feature? [Hire me on Upwork](https://www.upwork.com/freelancers/~01c0c3cf471b66a427).

## License

Code: [MIT](LICENSE). Fonts: SIL Open Font License (see `src/fonts`).
