import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: "Reviews are not configured." }, { status: 503 });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Log in to leave a review." }, { status: 401 });

  const { agentId, rating, comment } = await request.json();
  if (!agentId || typeof agentId !== "string") return NextResponse.json({ error: "An agent id is required." }, { status: 400 });
  const parsedRating = Number(rating);
  if (!Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 5) {
    return NextResponse.json({ error: "Rating must be between 1 and 5." }, { status: 400 });
  }

  const { data: purchase } = await supabase
    .from("purchases")
    .select("id")
    .eq("user_id", user.id)
    .eq("agent_id", agentId)
    .maybeSingle();
  if (!purchase) return NextResponse.json({ error: "Purchase the agent before reviewing it." }, { status: 403 });

  const { error } = await supabase.from("reviews").upsert(
    { agent_id: agentId, user_id: user.id, rating: parsedRating, comment: typeof comment === "string" ? comment.slice(0, 2000) : "" },
    { onConflict: "agent_id,user_id" },
  );
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  return NextResponse.json({ ok: true });
}
