# TY Growth site

Next.js 15 (App Router), React 19, Tailwind CSS v4, TypeScript. Package manager: pnpm.
`pnpm install`, `pnpm dev`, `pnpm build`. Vercel deploys `main` to the live site and every other branch to a preview.

- Home page: `app/(home)/page.tsx`. Service pages: `app/(home)/services/*` and `app/(home)/agent-ready`.
- Their look is version B, "stationery on a desk": shared pieces in `components/home/desk/blocks.tsx`, styles and tokens in `components/home/desk/desk.css` (scoped to `.desk`), hero drawings in `ServiceArt.tsx` and `HeroStationery.tsx`. Build new pages from these.
- Client logos: add the file to `public/logos/brands/` (one color, transparent, #0b2b23), then an entry in `BRANDS` in `components/home/blocks.tsx`.
- SEO: each page sets its title, description, canonical and link preview through `pageMeta` in `lib/seo.ts`. Preview images are 1200 x 630 in `public/og/`. Add new pages to `app/sitemap.ts`.
- Agent layer: `lib/agent/`, `app/api/agent/`, `components/agent/`, documented in `docs/agent-layer.md`.
- `HomeHeader`, `HomeFooter` and `motifs.tsx` are also used by `/work` and `/holiday`, which redirect to the home page for now.

## Rules

- Brand colors: forest ink #0b2b23, text #0c3429, forest #3b5842, moss #59762c, sprout #91c04a, lime #c7f17c, cream #f6f3e7, card #fbf9f1. Lime is for one action or one signal at a time.
- Never use em dashes. Plain conversational copy.
- Never invent numbers, clients, testimonials or results.
- Keep every /api/agent endpoint, openapi.json, llms.txt and the "For AI assistants and agents" section working. The section stays in the HTML but hidden from people.
- Keep the booking link unchanged. It lives in `components/home/shared.ts`.
- Work on a branch, never on main. Pushing main changes the live site.
- Do not POST to /api/agent/book or /api/agent/inquiry while testing. They create real bookings and send real email.

## Design versions

Version B (`design/hallmark`) was chosen and now covers the home and service pages. The other versions stay on their branches for reference: `design/unslop` (C, introduction cards) and `design/canvas` (D, night map).
- Website Design prices live in `websitePricing` in `lib/agent/config.ts`. The service page, llms.txt, the agent API and the structured data all read them.
