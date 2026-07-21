import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) return NextResponse.json({ error: "Payments are not configured." }, { status: 503 });

  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: "Accounts are not configured." }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Log in to purchase an agent." }, { status: 401 });

  const { agentId } = await request.json();
  if (!agentId || typeof agentId !== "string") return NextResponse.json({ error: "An agent id is required." }, { status: 400 });

  const admin = createAdminClient() ?? supabase;
  const { data: agent } = await admin.from("agents").select("id,name,price_cents,status").eq("id", agentId).maybeSingle();
  if (!agent || agent.status !== "approved") return NextResponse.json({ error: "Agent not found." }, { status: 404 });

  const origin = process.env.NEXT_PUBLIC_APP_URL ?? new URL(request.url).origin;

  if (agent.price_cents === 0) {
    await admin.from("purchases").upsert(
      { user_id: user.id, agent_id: agent.id, amount_cents: 0 },
      { onConflict: "user_id,agent_id", ignoreDuplicates: true },
    );
    return NextResponse.json({ url: `${origin}/checkout/success?agent=${agent.id}` });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: { name: agent.name },
          unit_amount: agent.price_cents,
        },
        quantity: 1,
      },
    ],
    metadata: { agentId: agent.id, userId: user.id },
    success_url: `${origin}/checkout/success?agent=${agent.id}`,
    cancel_url: `${origin}/marketplace/${agent.id}?checkout=cancelled`,
  });
  return NextResponse.json({ url: session.url });
}
