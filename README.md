# Agentix

Agentix is a polished AI agent marketplace built with Next.js 15, React 19, TypeScript, Tailwind CSS, Supabase, and Stripe.

## Start locally

1. Copy `.env.example` to `.env.local` and populate Supabase and Stripe credentials.
2. Run `npm install` then `npm run dev`.
3. Apply `supabase/schema.sql` in the Supabase SQL editor.

## Production deployment

Deploy on Vercel and set the environment variables from `.env.example`. Configure Stripe to send `checkout.session.completed` events to `/api/stripe/webhook`.

Checkout creates a Stripe session with a per-agent dynamic price. On completion, the webhook records the purchase and a notification in Supabase using the service-role key, which unlocks the agent in the buyer's workspace.

## What's implemented

- **Landing, Marketplace, Agent detail** — search, category/price filters, sort, pagination, screenshots, features, reviews.
- **Auth** — Supabase email/password login & registration, session-aware header.
- **Checkout** — Stripe Checkout with per-agent pricing; free agents unlock instantly.
- **Workspace** — lists purchased agents, chat shell per agent.
- **Developer Dashboard** — become a developer, publish agents (`/dashboard/new`), sales & revenue per agent.
- **Admin Dashboard** (`/admin`, requires `role = 'admin'` on a profile row) — approve/reject pending agents, ban/unban users, manage categories, view payment totals.
- **Reviews** — gated to buyers only, enforced both in Postgres RLS and the API route.
- **Notifications & Profile** — in-app notification bell, profile editing, purchase history.

Everything degrades gracefully without Supabase/Stripe credentials: pages render seed data instead of erroring.
