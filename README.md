# ScholarCraft

Service website for PhD thesis, dissertation and research paper assistance. Built with **Next.js App Router (JavaScript)** for easy deploy on Vercel.

## Features

- Landing page: hero, services, process, domains, experience, testimonials, FAQ, contact
- **ScholarCraft** text wordmark
- On-load lead popup (session-dismissed) + full contact form
- Floating WhatsApp CTA
- `POST /api/lead` emails submissions via Resend

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `LEAD_TO_EMAIL` | Inbox that receives leads |
| `LEAD_FROM_EMAIL` | Verified Resend from address |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, e.g. `919876543210` |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Optional Instagram profile URL |

Without Resend env vars, forms return a clear configuration error (503). Without WhatsApp number, the float button is hidden and hero falls back to “Explore services”.

### Edit copy & placeholders

All marketing copy, services, FAQs and **placeholder metrics/testimonials** live in [`src/lib/content.js`](src/lib/content.js). Replace `metric to confirm` stats and placeholder quotes with your real numbers before launch.

## Deploy on Vercel

1. Push this repo and import the project in Vercel.
2. Add the env vars above in Project Settings → Environment Variables.
3. Deploy. Verify a domain on Resend and set `LEAD_FROM_EMAIL` to that sender.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
