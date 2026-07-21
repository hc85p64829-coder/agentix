import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { getCurrentProfile } from "@/lib/profile";
import { createAdminClient } from "@/lib/supabase/admin";
import { setAgentStatus, setUserBanned, createCategory } from "./actions";

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="panel rounded-2xl p-5">
      <p className="text-sm text-zinc-500">{label}</p>
      <p className="mt-4 text-3xl font-semibold">{value}</p>
    </div>
  );
}

export default async function Admin() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  if (profile.role !== "admin") redirect("/dashboard");

  const admin = createAdminClient();
  if (!admin) {
    return (
      <>
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-6 py-20 text-center text-zinc-400">
          Admin tools require SUPABASE_SERVICE_ROLE_KEY to be configured.
        </main>
      </>
    );
  }

  const [{ data: agents }, { data: profiles }, { data: categories }, { data: purchases }] = await Promise.all([
    admin.from("agents").select("*").order("created_at", { ascending: false }),
    admin.from("profiles").select("*").order("created_at", { ascending: false }),
    admin.from("categories").select("*").order("name"),
    admin.from("purchases").select("amount_cents"),
  ]);

  const pending = (agents ?? []).filter((a) => a.status === "pending");
  const totalRevenue = (purchases ?? []).reduce((sum, p) => sum + p.amount_cents, 0);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-12">
        <p className="text-sm text-blue-400">Admin</p>
        <h1 className="mt-1 text-3xl font-semibold">Plattform-Verwaltung</h1>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <Stat label="Nutzer" value={(profiles ?? []).length} />
          <Stat label="Agenten" value={(agents ?? []).length} />
          <Stat label="Zu prüfen" value={pending.length} />
          <Stat label="Umsatz" value={`$${(totalRevenue / 100).toFixed(2)}`} />
        </div>

        <section className="panel mt-6 rounded-2xl p-6">
          <h2 className="font-medium">Neue Agenten prüfen</h2>
          {pending.length === 0 ? (
            <p className="mt-3 text-sm text-zinc-500">Keine offenen Anfragen.</p>
          ) : (
            <div className="mt-4 divide-y divide-white/10">
              {pending.map((agent) => (
                <div key={agent.id} className="flex items-center justify-between gap-4 py-4 text-sm">
                  <div>
                    <p className="font-medium">{agent.name}</p>
                    <p className="mt-1 max-w-xl text-xs text-zinc-500">{agent.description}</p>
                  </div>
                  <div className="flex flex-shrink-0 gap-2">
                    <form action={setAgentStatus.bind(null, agent.id, "approved")}>
                      <button className="rounded-lg bg-emerald-500/20 px-3 py-1.5 text-xs text-emerald-300">Freigeben</button>
                    </form>
                    <form action={setAgentStatus.bind(null, agent.id, "rejected")}>
                      <button className="rounded-lg bg-red-500/20 px-3 py-1.5 text-xs text-red-300">Ablehnen</button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="panel mt-6 rounded-2xl p-6">
          <h2 className="font-medium">Alle Agenten</h2>
          <div className="mt-4 divide-y divide-white/10">
            {(agents ?? []).map((agent) => (
              <div key={agent.id} className="flex items-center justify-between py-3 text-sm">
                <span>{agent.name}</span>
                <span className="text-xs text-zinc-500">{agent.status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="panel mt-6 rounded-2xl p-6">
          <h2 className="font-medium">Nutzer</h2>
          <div className="mt-4 divide-y divide-white/10">
            {(profiles ?? []).map((p) => (
              <div key={p.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p>{p.name || p.email}</p>
                  <p className="text-xs text-zinc-500">
                    {p.role}
                    {p.banned ? " · gesperrt" : ""}
                  </p>
                </div>
                <form action={setUserBanned.bind(null, p.id, !p.banned)}>
                  <button className="rounded-lg border border-white/10 px-3 py-1.5 text-xs">{p.banned ? "Entsperren" : "Sperren"}</button>
                </form>
              </div>
            ))}
          </div>
        </section>

        <section className="panel mt-6 rounded-2xl p-6">
          <h2 className="font-medium">Kategorien</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {(categories ?? []).map((c) => (
              <span key={c.id} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-zinc-400">
                {c.name}
              </span>
            ))}
          </div>
          <form action={createCategory} className="mt-4 flex gap-2">
            <input
              name="name"
              placeholder="Neue Kategorie"
              className="flex-1 rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:border-blue-400"
            />
            <button className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium">Hinzufügen</button>
          </form>
        </section>

        <section className="panel mt-6 rounded-2xl p-6">
          <h2 className="font-medium">Zahlungen</h2>
          <p className="mt-2 text-sm text-zinc-500">
            {(purchases ?? []).length} Transaktionen · ${(totalRevenue / 100).toFixed(2)} Gesamtumsatz
          </p>
        </section>
      </main>
    </>
  );
}
