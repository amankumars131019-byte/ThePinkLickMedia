# ThePinklickMedia — website

Next.js (App Router) + TypeScript + Tailwind v4, Motion, Lenis, MDX. Deploys to Vercel.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Checks: `npm run typecheck`, `npm run lint`, `npm run build`.

## Environment variables

| Name | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Live domain, no trailing slash. Used for canonical URLs, sitemap, Open Graph. |
| `RESEND_API_KEY` | Resend API key for the contact form. |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries. |
| `CONTACT_FROM_EMAIL` | Sender address. Its domain must be verified in Resend. |
| `NEXT_PUBLIC_CALENDLY_URL` | Calendly event link. Empty = booking buttons go to `/contact`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, with country code. Empty = WhatsApp button hidden. |
| `NEXT_PUBLIC_SHOW_PLACEHOLDERS` | `true` previews hidden blocks (reviews, stats, logos, founder). Leave empty in production. |

## Where content lives

- All copy: `content/*.ts` (typed). Blog posts: `content/blog/*.mdx`.
- Work images: `public/work/*` — made in-house for the concept projects (3D renders and layouts).
  Swap in client work as it arrives.
- Blog covers: `public/blog-covers/*` — 3D renders made for each post.
- Other images: `public/placeholders/*` — labelled placeholders (founder photo). Replace with
  real images (same file names, or update the paths in `content/`).
- Hidden until real data exists (empty arrays / `ready: false`):
  `content/testimonials.ts`, `content/stats.ts`, `content/clients.ts`, `content/about.ts` (founder).
- Case studies in `content/case-studies.ts` are **Concept** work and are labelled as such on the site.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo (framework: Next.js, defaults are fine).
3. Add the environment variables above in **Settings → Environment Variables**.
4. Deploy, then add your domain in **Settings → Domains** and point DNS as Vercel shows.
5. In Resend, verify the sending domain (DNS records) before relying on the form.
