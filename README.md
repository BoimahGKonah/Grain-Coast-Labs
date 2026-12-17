# Grain Coast Labs website

The website of **Grain Coast Labs**, a Liberian-born technology and innovation
company based in Monrovia, Liberia. Built with Next.js (App Router, TypeScript),
Tailwind CSS, Prisma and Zod, designed to be fast on phones and slow connections,
accessible, and honest: no invented clients, numbers or projects.

Project rules for AI coding assistants live in `CLAUDE.md`.

---

## Run it on your computer

Requirements: [Node.js](https://nodejs.org) 20 or newer (22 LTS recommended) and Git.

```bash
npm install            # installs packages and prepares the database client
cp .env.example .env   # first time only, then edit .env if needed
npx prisma migrate dev # first time only: creates the local database (prisma/dev.db)
npm run dev            # starts the site at http://localhost:3000
```

The page reloads by itself when you save a file. Stop the server with `Ctrl+C`.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with live reload |
| `npm run build` then `npm start` | The production build, locally (use this for Lighthouse) |
| `npm run lint` | Checks the code for mistakes |
| `npm run db:studio` | Opens Prisma Studio to see contact messages and sign-ups |

---

## Where to edit content

Almost all text lives in plain data files; pages read from them. Change a file,
save, and the site updates. You rarely need to touch the page code.

| What | File |
|---|---|
| Mission, vision, positioning | `src/content/company.ts` |
| Homepage text (hero, Academy teaser, partnerships…) | `src/content/home.ts` |
| About page (story, values, founder name and bio) | `src/content/about.ts` |
| Services intro and "How we work" | `src/content/services.ts` |
| The six divisions and their services | `src/data/divisions.ts` |
| The 14 industries | `src/data/industries.ts` |
| Projects (with honest status labels) | `src/data/projects.ts` |
| Innovation lab research areas | `src/data/research-areas.ts` |
| Academy tracks, waitlist, dates and fees | `src/content/academy.ts` |
| Menu, footer links, email, phone, social links | `src/data/navigation.ts` |
| Contact page text | `src/content/contact.ts` |
| Insights articles | `src/content/insights/*.md` (see below) |

The **Ask Grain** AI assistant answers from these same files, so updating the
content updates its answers too.

### Write an Insights article

1. Create `src/content/insights/my-article.md`. The file name becomes the address
   `/insights/my-article`.
2. Start it with front matter (copy it from `introducing-grain-coast-labs.md`):
   ```yaml
   ---
   title: "My article title"
   date: 2026-12-01
   topic: "AI"
   summary: "One or two sentences shown in the list."
   status: published
   ---
   ```
3. Write the article in Markdown below it. Use `status: coming-soon` (and no
   date or body) to list an article that isn't written yet.

### Add a real photo

- **Founder photo:** save it as `public/images/founder.jpg` (or `.png`/`.webp`). It
  appears on the About page automatically. Name, title and bio are in
  `src/content/about.ts`.
- **Other photos:** the site currently shows brand illustrations
  (`src/components/illustrations/Illustration.tsx`) where photos will go. Each
  item's `photo` field in the data files describes the photo needed. To use a
  real photo, put it in `src/assets/photos/` and use the `ResponsiveImage`
  component (see `src/assets/photos/README.md`).
- Use real Liberian people, photographed **with their consent**. No stock photos
  of public figures. Always write alt text that says what the photo shows.

### Add a delivered ("Live") project

Only when the work is delivered and in real use, and you have the client's
**written permission** to name them. Then, in `src/data/projects.ts`, add an
entry with `status: "live"` and describe what it does today; never estimate or
round up results. The comment at the top of that file has the full checklist.

---

## Database

- **Development:** SQLite, a file at `prisma/dev.db`. Nothing to install.
- **Production:** PostgreSQL (Neon or Supabase, both have free plans).
- `prisma/schema.prisma` is the **only** schema you edit. The production copy,
  `prisma/postgres/schema.prisma`, is generated from it by
  `npm run db:pg:schema` (Vercel runs this automatically).
- Production migrations live in `prisma/postgres/migrations/` and are applied by
  Vercel on every deploy (`npm run vercel-build` runs `prisma migrate deploy`).

**When you change a model** (rare):

1. Edit `prisma/schema.prisma`, then run `npx prisma migrate dev` (updates local SQLite).
2. Run `npm run db:pg:schema`, then create the PostgreSQL migration against a
   spare database (for example a Neon "dev" branch):
   ```bash
   # with DATABASE_URL and DIRECT_URL pointing at the spare database
   npx prisma migrate dev --schema prisma/postgres/schema.prisma --name describe-the-change
   ```
3. Commit both migrations. The next Vercel deploy applies it to production.

---

## Environment variables

Listed with explanations in `.env.example`. Never commit `.env`.

| Variable | Needed | What it is |
|---|---|---|
| `DATABASE_URL` | Yes | Database address. Locally `file:./dev.db`; in production the **pooled** PostgreSQL URL |
| `DIRECT_URL` | Production | The **direct** PostgreSQL URL, used for migrations |
| `SITE_URL` | Production | Your public address, e.g. `https://graincoastlabs.com` (no trailing slash) |
| `ASK_GRAIN_AI` | Optional | Set to `on` (on Vercel) to switch on the Ask Grain chat via Vercel AI Gateway with no key; needs paid AI Gateway credit. Off by default: visitors get a plain welcome with links |
| `AI_GATEWAY_API_KEY` | Optional | Ask Grain via Vercel AI Gateway with a key (works anywhere) |
| `ANTHROPIC_API_KEY` | Optional | Ask Grain straight to Anthropic instead (billed per message to that account) |
| `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` | Optional | Email notification for each new contact message |

---

## Deploy (Vercel)

1. Push the project to a GitHub repository.
2. In Vercel: **Add New… → Project**, import the repository. Vercel detects Next.js
   and uses `npm run vercel-build` automatically.
3. Add the environment variables above (at least `DATABASE_URL`, `DIRECT_URL`,
   `SITE_URL`) for **Production** before the first deploy.
4. Deploy. The build creates the database tables on the first run.
5. Add your domain under **Settings → Domains** and follow the DNS instructions.

---

## Before launch: things to confirm

Every placeholder has been filled with a sensible default. Review these and
change any that aren't right:

| What | Where |
|---|---|
| Privacy notice: company name, retention (24 months), reply time (30 days), providers (Vercel, Neon, Resend) | `src/content/pages/privacy.md` (have it checked by someone with legal knowledge) |
| Accessibility reply time (5 working days) | `src/content/pages/accessibility.md` |
| Academy dates and fees ("announced to the waitlist first") | `src/content/academy.ts` |
| Facebook link (removed until the page exists) | `src/data/navigation.ts` |
| Real photos (illustrations for now) | see "Add a real photo" above |

---

## Design

The light editorial "Lone Star Signal" theme: warm paper pages, near-black ink
bands, Space Grotesk headings, monospace labels, square shapes. Tokens are in
`src/app/globals.css`; every color, type style, component and illustration is
shown at `/styleguide` (not listed in search engines).
