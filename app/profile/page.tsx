import { redirect } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { getCurrentProfile } from "@/lib/profile";
import { getMyAgents } from "@/lib/agents";
import { updateName } from "./actions";

export default async function Profile() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");

  const purchases = await getMyAgents();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-blue-500 text-2xl font-semibold text-white">
            {(profile.name || profile.email)[0]?.toUpperCase()}
          </span>
          <div>
            <h1 className="text-2xl font-semibold">{profile.name || profile.email}</h1>
            <p className="text-sm text-zinc-500">
              {profile.email} · {profile.role}
            </p>
          </div>
        </div>

        <section className="panel mt-8 rounded-2xl p-5">
          <h2 className="font-medium">Profil bearbeiten</h2>
          <form action={updateName} className="mt-4 flex gap-2">
            <input
              name="name"
              defaultValue={profile.name ?? ""}
              placeholder="Name"
              className="flex-1 rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:border-blue-400"
            />
            <button className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium">Speichern</button>
          </form>
        </section>

        <section className="panel mt-6 rounded-2xl p-5">
          <h2 className="font-medium">Meine Käufe</h2>
          {purchases.length === 0 ? (
            <p className="mt-3 text-sm text-zinc-500">
              Noch keine Käufe. <Link href="/marketplace" className="text-blue-400">Marketplace durchsuchen</Link>
            </p>
          ) : (
            <div className="mt-4 divide-y divide-white/10">
              {purchases.map((agent) => (
                <Link key={agent.id} href={`/marketplace/${agent.id}`} className="flex items-center justify-between py-3 text-sm hover:text-blue-300">
                  <span>{agent.name}</span>
                  <span className="text-xs text-zinc-500">{agent.price_cents === 0 ? "Free" : `$${(agent.price_cents / 100).toFixed(0)}`}</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="panel mt-6 rounded-2xl p-5">
          <h2 className="font-medium">Abonnements</h2>
          <p className="mt-3 text-sm text-zinc-500">Keine aktiven Abonnements.</p>
        </section>

        <section className="panel mt-6 rounded-2xl p-5">
          <h2 className="font-medium">Rechnungen</h2>
          <p className="mt-3 text-sm text-zinc-500">Rechnungen erscheinen hier, sobald Zahlungen abgeschlossen sind.</p>
        </section>
      </main>
    </>
  );
}
