import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });

  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), signature, secret);
  } catch {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const agentId = session.metadata?.agentId;
    const userId = session.metadata?.userId;
    const admin = createAdminClient();
    if (admin && agentId && userId) {
      await admin.from("purchases").upsert(
        {
          user_id: userId,
          agent_id: agentId,
          stripe_session_id: session.id,
          amount_cents: session.amount_total ?? 0,
        },
        { onConflict: "user_id,agent_id", ignoreDuplicates: true },
      );
      const { data: agent } = await admin.from("agents").select("name").eq("id", agentId).maybeSingle();
      await admin.from("notifications").insert({
        user_id: userId,
        type: "purchase",
        message: `Kauf erfolgreich: ${agent?.name ?? "Agent"} ist jetzt in deinem Workspace verfügbar.`,
      });
    }
  }

  return NextResponse.json({ received: true, type: event.type });
}
