import Link from "next/link";
import { LayoutDashboard, ShieldCheck, Wallet } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

const steps = [
  {
    icon: LayoutDashboard,
    title: "Agent im Dashboard erstellen",
    copy: "Kein SDK, keine Deploys: Name, Beschreibung, Kategorie, Preis, Features und Screenshots trägst du direkt im Developer Dashboard ein.",
  },
  {
    icon: ShieldCheck,
    title: "Prüfung durch Agentix",
    copy: "Jeder neue Agent geht als 'pending' ins Admin-Review. Erst nach Freigabe erscheint er live im Marketplace.",
  },
  {
    icon: Wallet,
    title: "Verkäufe & Einnahmen verfolgen",
    copy: "Käufe laufen über Stripe Checkout. Verkaufszahlen und Einnahmen pro Agent siehst du live im Dashboard.",
  },
];

export default function Developers() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm text-blue-400">Developer platform</p>
        <h1 className="mt-2 max-w-2xl text-5xl font-semibold tracking-tight">Build agents people want to hire.</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-400">
          Bring your expertise to the Agentix marketplace and monetize AI agents — no code required to publish, just a
          dashboard form and a review step.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/register" className="rounded-lg bg-blue-500 px-5 py-3 text-sm font-medium hover:bg-blue-400">
            Become a developer
          </Link>
          <Link href="/developers/docs" className="rounded-lg border border-white/15 px-5 py-3 text-sm font-medium hover:bg-white/5">
            Read the docs →
          </Link>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="panel rounded-2xl p-6">
              <Icon className="h-5 w-5 text-blue-400" />
              <h2 className="mt-5 font-medium">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{copy}</p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
