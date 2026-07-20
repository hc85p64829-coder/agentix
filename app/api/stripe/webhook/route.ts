import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const stripe = getStripe(); const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });
  try { const event = stripe.webhooks.constructEvent(await request.text(), signature, secret); /* Persist subscription state in Supabase for event.type here. */ return NextResponse.json({ received: true, type: event.type }); }
  catch { return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 }); }
}
