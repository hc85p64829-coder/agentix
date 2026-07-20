import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) return NextResponse.json({ error: "Payments are not configured." }, { status: 503 });
  const { priceId } = await request.json();
  if (!priceId || typeof priceId !== "string") return NextResponse.json({ error: "A Stripe price ID is required." }, { status: 400 });
  const origin = process.env.NEXT_PUBLIC_APP_URL ?? new URL(request.url).origin;
  const session = await stripe.checkout.sessions.create({ mode: "subscription", line_items: [{ price: priceId, quantity: 1 }], success_url: `${origin}/dashboard?checkout=success`, cancel_url: `${origin}/pricing?checkout=cancelled` });
  return NextResponse.json({ url: session.url });
}
