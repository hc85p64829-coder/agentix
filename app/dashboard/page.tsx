import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile, getCurrentUser } from "@/lib/profile";
import { becomeDeveloper } from "./actions";
import type { Agent } from "@/lib/types";

const statusLabel: Record<string, string> = { pending: "In Prüfung", approved: "Live", rejected: "Abgelehnt" };
const statusColor: Record<string, string> = {
  pending: "text-amber-300",
  approved: "text-emerald-300",
  rejected: "text-red-300",
};

export default async function Dashboard() {
  const supabase = await createClient();
  if (supabase) {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
  }

  const profile = await getCurrentProfile();

  if (!profile || profile.role === "user") {
    return (
      <>
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-6 py-20 text-center">
          <p className="text-sm text-blue-400">Developer platform</p>
          <h1 className="mt-2 text-3xl font-semibold">Werde Agentix-Entwickler.</h1>
          <p className="mt-4 text-zinc-400">
            Veröffentliche deine eigenen KI-Agenten im Marketplace, verfolge Verkäufe und behalte deine Einnahmen im Blick.
          </p>
          <form action={becomeDeveloper} className="mt-8">
            <button type="submit" className="rounded-lg bg-blue-500 px-6 py-3 text-sm font-medium hover:bg-blue-400">
              Become a developer
            </button>
          </form>
        </main>
      </>
    );
  }

  let agents: Agent[] = [];
  let salesByAgent = new Map<string, { count: number; revenue: number }>();

  if (supabase) {
    const { data: { user } } = await supabase.auth.getUser();
    const { data: ownAgents } = await supabase
      .from("agents")
      .select("*")
      .eq("developer_id", user!.id)
      .order("created_at", { ascending: false });
    agents = (ownAgents ?? []) as Agent[];

    const agentIds = agents.map((a) => a.id);
    if (agentIds.length > 0) {
      const { data: purchases } = await supabase.from("purchases").select("agent_id,amount_cents").in("agent_id", agentIds);
      salesByAgent = new Map();
      (purchases ?? []).forEach((p) => {
        const s = salesByAgent.get(p.agent_id) ?? { count: 0, revenue: 0 };
        s.count += 1;
        s.revenue += p.amount_cents;
        salesByAgent.set(p.agent_id, s);
      });
    }
  }

  const totalSales = [...salesByAgent.values()].reduce((sum, s) => sum + s.count, 0);
  const totalRevenue = [...salesByAgent.values()].reduce((sum, s) => sum + s.revenue, 0);
  const liveAgents = agents.filter((a) => a.status === "approved").length;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-blue-400">Developer Dashboard</p>
            <h1 className="mt-1 text-3xl font-semibold">Deine Agenten, im Überblick.</h1>
          </div>
          <Link href="/dashboard/new" className="rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-medium hover:bg-blue-400">
            Agent erstellen
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="panel rounded-2xl p-5">
            <p className="text-sm text-zinc-500">Verkäufe</p>
            <p className="mt-4 text-3xl font-semibold">{totalSales}</p>
          </div>
          <div className="panel rounded-2xl p-5">
            <p className="text-sm text-zinc-500">Einnahmen</p>
            <p className="mt-4 text-3xl font-semibold">${(totalRevenue / 100).toFixed(2)}</p>
          </div>
          <div className="panel rounded-2xl p-5">
            <p className="text-sm text-zinc-500">Aktive Agenten</p>
            <p className="mt-4 text-3xl font-semibold">{liveAgents}</p>
          </div>
        </div>

        <section className="panel mt-6 rounded-2xl p-6">
          <h2 className="font-medium">Meine Agenten</h2>
          {agents.length === 0 ? (
            <p className="mt-4 text-sm text-zinc-500">Noch keine Agenten veröffentlicht.</p>
          ) : (
            <div className="mt-4 divide-y divide-white/10">
              {agents.map((agent) => {
                const stats = salesByAgent.get(agent.id);
                return (
                  <div key={agent.id} className="flex items-center justify-between py-4 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: agent.color }}>
                        ✦
                      </span>
                      <div>
                        <p className="font-medium">{agent.name}</p>
                        <p className={`text-xs ${statusColor[agent.status]}`}>{statusLabel[agent.status]}</p>
                      </div>
                    </div>
                    <div className="text-right text-xs text-zinc-500">
                      <p>{stats?.count ?? 0} Verkäufe</p>
                      <p>${((stats?.revenue ?? 0) / 100).toFixed(2)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="panel mt-6 rounded-2xl p-6">
          <h2 className="font-medium">Auszahlungen</h2>
          <p className="mt-2 text-sm text-zinc-500">Auszahlungen an dein Bankkonto sind noch nicht verfügbar. Wir melden uns, sobald Payouts live sind.</p>
        </section>
      </main>
    </>
  );
}
