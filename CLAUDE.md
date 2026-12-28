# TY Growth site

Next.js 15 (App Router), React 19, Tailwind CSS v4, TypeScript. Package manager: pnpm.
`pnpm install`, `pnpm dev`, `pnpm build`. Vercel deploys `main` to the live site and every other branch to a preview.

- Home page: `app/(home)/page.tsx`. Shared pieces: `components/home/`. Theme tokens: `app/(home)/home.css`.
- Agent layer: `lib/agent/`, `app/api/agent/`, `components/agent/`, documented in `docs/agent-layer.md`.
- `components/home/blocks.tsx` and `motifs.tsx` are also used by the service pages. Changing them changes every page.

## Rules

- Brand colors: forest ink #0b2b23, text #0c3429, forest #3b5842, moss #59762c, sprout #91c04a, lime #c7f17c, cream #f6f3e7, card #fbf9f1. Lime is for one action or one signal at a time.
- Never use em dashes. Plain conversational copy.
- Never invent numbers, clients, testimonials or results.
- Keep every /api/agent endpoint, openapi.json, llms.txt and the "For AI assistants and agents" section working.
- Keep the booking link unchanged. It lives in `components/home/shared.ts`.
- Work on a branch, never on main. Pushing main changes the live site.
- Do not POST to /api/agent/book or /api/agent/inquiry while testing. They create real bookings and send real email.

## Design versions

The words, links and section order are the same in every version. Only the look changes.

| Version | Branch | Look |
| --- | --- | --- |
| A | `main` | Current site, the control |
| B | `design/hallmark` | Hallmark, Coral theme: printed stationery on a desk |
| C | `design/unslop` | Unslop: same layout, flat introduction cards |
| D | `design/canvas` | Night map: dark hero with one Hairline figure |
