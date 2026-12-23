# Felipe Monteiro — Portfolio

**Live site: [www.felipedeamonteiro.com](https://www.felipedeamonteiro.com)**

Personal portfolio built with Next.js, React, TypeScript, Tailwind CSS, three.js (React Three Fiber), Motion, React Hook Form, and Zod.

Contributors and AI agents: read [`AGENTS.md`](AGENTS.md) first. It documents the architecture, design system, i18n and conventions, and must be updated with every feature change.

## Requirements

- Node.js 24 or newer (see `.nvmrc`)
- npm 11 or newer

## Getting started

```bash
nvm use
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3003](http://localhost:3003).

## Environment variables

The contact form needs these values in `.env.local`:

- `USER_MAIL`: Gmail address used by Nodemailer
- `MAIL_PASSWORD`: 16-letter Google app password (Gmail rejects the account password)
- `DESTINATION_MAIL`: address that receives contact messages

Environment files are ignored by Git. Do not commit credentials. Production
needs the same three variables in Vercel (see [Deployment](#deployment)).

## Commands

```bash
npm run dev           # Development server on port 3003
npm run build         # Production build
npm run start         # Production server on port 3003
npm run lint          # ESLint
npm run typecheck     # Strict TypeScript checks
npm run format        # Format files with Prettier
npm run format:check  # Verify formatting
```

## Pages

| Route       | Description                                                                                        |
| ----------- | -------------------------------------------------------------------------------------------------- |
| `/`         | Main portfolio: neon-glass layout with a 3D workstation, a neon-city parallax scene and a 3D globe |
| `/original` | First version of the site                                                                          |
| `/glass`    | Neon-glass layout without 3D or parallax                                                           |
| `/cyber`    | Always-dark 3D layout                                                                              |
| `/parallax` | Always-dark neon-city parallax                                                                     |

Only `/` is linked and indexed. The other four layouts are kept for reference and are reachable only by typing their URL. Every page is available in Portuguese (default), English (`/en`), Spanish (`/es`) and Japanese (`/ja`).

## Editing the content

| What                                                       | Where                                                          |
| ---------------------------------------------------------- | -------------------------------------------------------------- |
| Texts (every visible sentence)                             | `src/i18n/dictionaries/` (`pt-BR`, `en`, `es`, `ja`: edit all) |
| Jobs, company links, projects, skills, tools, social links | `src/content/profile.ts`                                       |
| Project covers (1120x700 `.webp`)                          | `public/projects/`                                             |

Lists are matched by position, so a new job or project goes in `profile.ts` and
in the four dictionaries in the same order.

## Deployment

The site runs on Vercel (project `felipe-websitex`). Every push to `master`
deploys to production.

### Domain

- `felipedeamonteiro.com` was bought on Vercel, which also hosts its DNS and
  issues the HTTPS certificate. Manage and renew it in the Vercel dashboard,
  under **Domains**.
- The main address is `https://www.felipedeamonteiro.com`. The version without
  `www` redirects to it (308).
- `https://felipe-websitex.vercel.app` still serves the same site.

### Google and link previews

Every page sends its title, description and preview image (`public/og/`, one per
language). `public/sitemap.xml` and `public/robots.txt` guide search engines, and
the main page tells Google that the `www` address is the official one.

To get listed sooner, open [Google Search Console](https://search.google.com/search-console),
add `felipedeamonteiro.com` as a **Domain** property, create the TXT record it
gives you in Vercel (**Domains > felipedeamonteiro.com > DNS Records**), then
submit `https://www.felipedeamonteiro.com/sitemap.xml` under **Sitemaps**.

LinkedIn caches previews: refresh them with the
[Post Inspector](https://www.linkedin.com/post-inspector/).

### Environment variables in production

In **Settings > Environment Variables**, set `USER_MAIL`, `MAIL_PASSWORD` and
`DESTINATION_MAIL` for Production. Changes only apply to new deployments, so
redeploy afterwards.

### Spam and abuse protection

Already in the code, active on every deployment:

- Vercel BotID (free Basic level) rejects automated submissions. It is off
  outside Vercel.
- 5 attempts per visitor every 10 minutes and 30 emails per hour in total,
  counted separately by each server instance.
- Same-origin check, hidden trap field, 32 KB body limit and security headers.

Configured by hand in Vercel, because it is shared by all instances:
**Firewall > Rules > new rule**, path equals `/api/contact` and method equals
`POST`, action **Rate Limit**, 10 requests per 600 seconds by IP, then publish.

### Checking the contact form

Test the live form by hand in a normal browser: `curl` and automated browsers
get a 403 from BotID. Status codes returned by `/api/contact`:

| Code | Meaning                                                                    |
| ---- | -------------------------------------------------------------------------- |
| 200  | Gmail accepted the message                                                 |
| 400  | Invalid fields, or the trap field was filled in                            |
| 403  | Request from another site, or BotID considered it a bot                    |
| 413  | Body too large                                                             |
| 429  | Too many attempts                                                          |
| 502  | Gmail refused the login or the message: check the app password             |
| 503  | Email variables missing: set them in Vercel (or `.env.local`) and redeploy |

If the form shows an error and no request reaches the API, the visitor's
browser (usually an ad blocker) blocked the BotID script.

## Stack

- Next.js 16 (Pages Router)
- React 19 and TypeScript 5
- Tailwind CSS 4 with class-based dark mode
- three.js with React Three Fiber, drei and postprocessing (client-only, lazy-loaded)
- Motion for scroll-driven parallax and reveals
- Next.js built-in i18n: pt-BR, en, es, ja
- Zod validation shared by the contact form and API
- Nodemailer for contact delivery and Vercel BotID against bots
- ESLint 9 and Prettier with Tailwind class sorting
