# Maya & Kian — Wedding Website

A multi-page wedding website built with Next.js 16 (App Router), TypeScript,
Tailwind CSS v4, and Framer Motion. Warm cream-and-sage editorial aesthetic
with scroll-triggered reveals, a live countdown, a lightbox gallery, and a
real RSVP form that emails you when someone responds.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in your SMTP details, see below
npm run dev                  # http://localhost:3000
```

## Important: this needs a Node server, not static hosting

Because the RSVP form sends real email through an API route
(`src/app/api/rsvp/route.ts`), this project **cannot** be deployed as a
static export (no GitHub Pages, no plain S3 bucket). It needs somewhere
that runs Node.js:

```bash
npm run build
npm run start      # serves the production build
```

Deploy it to **Vercel** (simplest — just import the repo), or any other
Node-capable host (Render, Railway, a VPS with `pm2`, etc). Set the
environment variables from `.env.example` in that host's dashboard.

## Setting up RSVP emails (Nodemailer)

1. Copy `.env.example` to `.env.local`.
2. Set `GMAIL_ADDRESS` to the Gmail account that should receive RSVPs.
3. Set `GMAIL_APP_PASSWORD` to an [App Password](https://myaccount.google.com/apppasswords), not your regular Gmail password. Google requires 2-Step Verification to create one.
4. Restart the dev server after editing `.env.local`.

Every RSVP submission sends an email to `GMAIL_ADDRESS` with the guest's name,
email, attending status, guest count, and any notes — and sets `Reply-To` to
the guest's email so you can just hit reply. There's also a hidden honeypot
field to quietly filter out basic bots.

**Never commit `.env.local`** — it's already git-ignored.

## Make it yours

Almost everything on the site — names, date, venue, schedule, love story,
and every photo — comes from one file:

```
src/lib/config.ts
```

Edit the values there and every page updates automatically. Photos are
stored in `public/images` and referenced with root-relative paths such as
`/images/hero-cover.jpg`. Add your own images to `public/images` and update
the corresponding paths in the config.

## Pages

| Route         | What's there                                                     |
|---------------|--------------------------------------------------------------------|
| `/`           | Hero invitation card, save-the-date marquee, countdown, story teaser |
| `/our-story`  | Alternating photo/text timeline, numbered chapters                 |
| `/details`    | Ceremony & reception cards, schedule, dress code                   |
| `/gallery`    | Masonry photo grid with a keyboard-navigable lightbox              |
| `/rsvp`       | RSVP form — emails you via `/api/rsvp` on submit                   |

## Stack

- Next.js 16 (App Router, Node server — see note above)
- Tailwind CSS v4
- Framer Motion (scroll reveals, lightbox transitions)
- Nodemailer (RSVP email delivery)
- lucide-react (icons)
- Fonts: Fraunces (display), Sora (body), Space Mono (labels/countdown) —
  loaded via Google Fonts, no build-time dependency

## Accessibility notes

- Respects `prefers-reduced-motion` (animations shorten to ~0)
- Lightbox is keyboard-navigable (Esc, ← →)
- Visible focus states on interactive elements
