import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function POST(request: Request) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: "Not configured." }, { status: 503 });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Log in first." }, { status: 401 });

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (!profile || profile.role === "user") {
    return NextResponse.json({ error: "Become a developer before publishing agents." }, { status: 403 });
  }

  const body = await request.json();
  const { name, description, categoryId, priceCents, color, features, screenshots, docsUrl } = body;
  if (!name || typeof name !== "string" || !description || typeof description !== "string") {
    return NextResponse.json({ error: "Name and description are required." }, { status: 400 });
  }

  const id = `${slugify(name)}-${Math.random().toString(36).slice(2, 7)}`;
  const { error } = await supabase.from("agents").insert({
    id,
    developer_id: user.id,
    category_id: typeof categoryId === "string" ? categoryId : null,
    name,
    description,
    price_cents: Number.isFinite(Number(priceCents)) ? Math.max(0, Math.round(Number(priceCents))) : 0,
    color: typeof color === "string" && color ? color : "#2563eb",
    features: Array.isArray(features) ? features.filter((f) => typeof f === "string" && f.trim()).slice(0, 10) : [],
    screenshots: Array.isArray(screenshots) ? screenshots.filter((s) => typeof s === "string" && s.trim()).slice(0, 6) : [],
    docs_url: typeof docsUrl === "string" && docsUrl ? docsUrl : null,
    status: "pending",
  });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true, id });
}
