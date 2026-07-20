# Agentix

Agentix is a polished AI agent marketplace built with Next.js 15, React 19, TypeScript, Tailwind CSS, Supabase, and Stripe.

## Start locally

1. Copy `.env.example` to `.env.local` and populate Supabase and Stripe credentials.
2. Run `npm install` then `npm run dev`.
3. Apply `supabase/schema.sql` in the Supabase SQL editor.

## Production deployment

Deploy on Vercel and set the environment variables from `.env.example`. Configure Stripe to send events to `/api/stripe/webhook` and use a recurring Price ID with `/api/checkout`.

The checkout endpoint deliberately validates configuration and price IDs. Webhook signature verification is enabled; add event-specific persistence to the marked location once subscription records are defined.
