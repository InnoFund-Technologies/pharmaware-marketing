# Pharmaware marketing site

The public website for Pharmaware: one page, built with Next.js (App Router), TypeScript and plain CSS.
The approved design it follows is in `../pharmaware-site-design/index.html`.

## Run it locally

You need Node.js 20.9 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev
```

Open http://localhost:3000. The page works without the environment variables, but the demo form will
say the request wasn't sent.

| Command      | What it does                                    |
| ------------ | ----------------------------------------------- |
| `pnpm dev`   | Development server                              |
| `pnpm build` | Production build                                |
| `pnpm start` | Serve the production build (run `build` first)  |
| `pnpm lint`  | ESLint                                          |

The build downloads Poppins and Inter from Google Fonts, so it needs an internet connection.

## Environment variables

Put these in `.env.local`, which git ignores. Never commit real values.

| Variable          | Needed | What it is                                                              |
| ----------------- | ------ | ----------------------------------------------------------------------- |
| `SMTP_HOST`       | Yes    | Mail server                                                             |
| `SMTP_PORT`       | Yes    | `465` (TLS) or `587` (STARTTLS)                                         |
| `SMTP_USER`       | Yes    | Mail account                                                            |
| `SMTP_PASS`       | Yes    | Its password, or an app password                                        |
| `DEMO_TO_EMAIL`   | Yes    | Where demo requests are delivered                                       |
| `DEMO_FROM_EMAIL` | Yes    | Sender address; the mail account must be allowed to send as it          |
| `SITE_URL`        | No     | Public address, e.g. `https://www.example.com`. Used at build time in the sitemap, robots.txt, canonical link and social cards. On Vercel it falls back to the project's production domain. |

## Deploy to Vercel

1. Push the repository to GitHub and import it at https://vercel.com/new.
2. Set **Root Directory** to `pharmaware-marketing`. Vercel detects Next.js and pnpm; leave
   the build settings as they are.
3. Under **Environment Variables**, add the variables above for Production. Add them for Preview too
   if the form should send from preview deployments.
4. Deploy, then send yourself a request through the form to check the email arrives.

To change a variable later, go to **Project Settings → Environment Variables**, then redeploy: changes
only reach new deployments. After adding a custom domain, set `SITE_URL` to it and redeploy.

## Where things are

- `lib/content.ts`: the lists on the page (features, tour tabs, steps, controls, footer links).
- `components/`: one component and CSS Module per section. Shared styles are in `app/globals.css`.
- `lib/demo.ts`: the demo form's validation, used in the browser and on the server.
- `app/actions.ts`: receives the form, then applies the honeypot, rate limit and email steps.
- `app/opengraph-image.tsx`: the social sharing image.

## Demo form and spam

- A hidden field catches bots that fill in everything.
- Each IP address can send 5 requests in 10 minutes. The count is kept in memory, so on Vercel each
  running instance counts separately and it resets when an instance restarts. For a strict limit, use
  Vercel Firewall rate limiting or a shared store such as Redis.
- If you host somewhere other than Vercel, make sure your proxy sets `X-Real-IP` itself. Otherwise
  visitors can fake their address and get around the limit.
