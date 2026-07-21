import { createClient } from "@/lib/supabase/server";
import type { Agent, Category, Review } from "@/lib/types";

type SupabaseServerClient = NonNullable<Awaited<ReturnType<typeof createClient>>>;

// Demo data shown when Supabase isn't configured yet, so the app renders without a backend.
const seedAgents: Agent[] = [
  {
    id: "immoflow",
    developer_id: null,
    category_id: "real-estate",
    name: "ImmoFlow",
    description:
      "KI-Chatbot für Immobilienmakler: beantwortet Objektfragen auf einer personalisierten Demo-Seite und speichert jede Konversation als Lead.",
    features: [
      "Beantwortet Objektfragen automatisch auf einer personalisierten Seite",
      "Speichert jede Konversation als qualifizierten Lead",
      "Konfigurierbarer Kontext pro Objekt und Makler",
    ],
    screenshots: [],
    color: "#0f766e",
    price_cents: 2900,
    version: "1.0.0",
    docs_url: null,
    status: "approved",
    created_at: new Date(0).toISOString(),
    updated_at: new Date(0).toISOString(),
    developer_name: "Agentix Verified",
    rating: null,
    review_count: 0,
  },
];

const seedCategories: Category[] = [
  { id: "real-estate", name: "Real Estate" },
  { id: "productivity", name: "Productivity" },
  { id: "sales", name: "Sales" },
  { id: "support", name: "Support" },
  { id: "marketing", name: "Marketing" },
  { id: "development", name: "Development" },
];

async function enrichAgents(supabase: SupabaseServerClient, agents: Agent[]): Promise<Agent[]> {
  if (agents.length === 0) return agents;
  const developerIds = [...new Set(agents.map((a) => a.developer_id).filter(Boolean))] as string[];
  const agentIds = agents.map((a) => a.id);
  const [{ data: profiles }, { data: reviews }] = await Promise.all([
    developerIds.length
      ? supabase.from("profiles").select("id,name").in("id", developerIds)
      : Promise.resolve({ data: [] as { id: string; name: string | null }[] }),
    supabase.from("reviews").select("agent_id,rating").in("agent_id", agentIds),
  ]);
  const nameById = new Map((profiles ?? []).map((p) => [p.id, p.name]));
  const statsByAgent = new Map<string, { sum: number; count: number }>();
  (reviews ?? []).forEach((r) => {
    const stats = statsByAgent.get(r.agent_id) ?? { sum: 0, count: 0 };
    stats.sum += r.rating;
    stats.count += 1;
    statsByAgent.set(r.agent_id, stats);
  });
  return agents.map((agent) => {
    const stats = statsByAgent.get(agent.id);
    return {
      ...agent,
      developer_name: agent.developer_id ? nameById.get(agent.developer_id) ?? "Agentix Developer" : "Agentix Verified",
      rating: stats ? Math.round((stats.sum / stats.count) * 10) / 10 : null,
      review_count: stats?.count ?? 0,
    };
  });
}

export async function listAgents(): Promise<Agent[]> {
  const supabase = await createClient();
  if (!supabase) return seedAgents;
  const { data } = await supabase.from("agents").select("*").eq("status", "approved").order("created_at", { ascending: false });
  if (!data || data.length === 0) return seedAgents;
  return enrichAgents(supabase, data as Agent[]);
}

export async function getAgent(id: string): Promise<Agent | null> {
  const supabase = await createClient();
  if (!supabase) return seedAgents.find((a) => a.id === id) ?? null;
  const { data } = await supabase.from("agents").select("*").eq("id", id).eq("status", "approved").maybeSingle();
  if (!data) return seedAgents.find((a) => a.id === id) ?? null;
  const [enriched] = await enrichAgents(supabase, [data as Agent]);
  return enriched;
}

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient();
  if (!supabase) return seedCategories;
  const { data } = await supabase.from("categories").select("id,name").order("name");
  return data && data.length ? (data as Category[]) : seedCategories;
}

export async function getReviews(agentId: string): Promise<Review[]> {
  const supabase = await createClient();
  if (!supabase) return [];
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("agent_id", agentId)
    .order("created_at", { ascending: false });
  if (!reviews || reviews.length === 0) return [];
  const userIds = [...new Set(reviews.map((r) => r.user_id))];
  const { data: profiles } = await supabase.from("profiles").select("id,name").in("id", userIds);
  const nameById = new Map((profiles ?? []).map((p) => [p.id, p.name]));
  return reviews.map((r) => ({ ...r, reviewer_name: nameById.get(r.user_id) ?? "Agentix user" }));
}

export async function getMyAgents(): Promise<Agent[]> {
  const supabase = await createClient();
  if (!supabase) return seedAgents;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data: purchases } = await supabase.from("purchases").select("agent_id").eq("user_id", user.id);
  const agentIds = (purchases ?? []).map((p) => p.agent_id);
  if (agentIds.length === 0) return [];
  const { data } = await supabase.from("agents").select("*").in("id", agentIds);
  if (!data) return [];
  return enrichAgents(supabase, data as Agent[]);
}

export async function hasPurchased(agentId: string): Promise<boolean> {
  const supabase = await createClient();
  if (!supabase) return false;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { data } = await supabase.from("purchases").select("id").eq("user_id", user.id).eq("agent_id", agentId).maybeSingle();
  return Boolean(data);
}
