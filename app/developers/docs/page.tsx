import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

const steps = [
  {
    title: "1. Konto erstellen",
    body: "Registriere dich unter /register mit Name, E-Mail und Passwort. Jedes neue Konto startet mit der Rolle 'user'.",
  },
  {
    title: "2. Developer werden",
    body: "Öffne /dashboard. Solange dein Konto noch die Rolle 'user' hat, siehst du dort nur den Button 'Become a developer'. Ein Klick schaltet deine Rolle auf 'developer' und schaltet das Developer Dashboard frei.",
  },
  {
    title: "3. Agent erstellen",
    body: "Unter /dashboard/new füllst du das Formular aus: Name, Beschreibung, Kategorie, Preis in USD (0 = kostenlos), eine Akzentfarbe, Features (eine Zeile pro Punkt), Screenshot-URLs (eine Zeile pro Bild) und optional ein Link zu externer Dokumentation. Beim Absenden wird der Agent mit Status 'pending' angelegt — er ist noch nicht öffentlich sichtbar.",
  },
  {
    title: "4. Prüfung durch Agentix",
    body: "Das Agentix-Team prüft jeden neuen Agenten im Admin-Bereich (/admin, nur für Rolle 'admin'). Dort wird er entweder freigegeben (Status 'approved') oder abgelehnt (Status 'rejected'). Erst nach Freigabe erscheint er im öffentlichen Marketplace.",
  },
  {
    title: "5. Verkauf & Auszahlung",
    body: "Käufer bezahlen über Stripe Checkout mit einem dynamischen Preis pro Agent. Kostenlose Agenten werden sofort freigeschaltet. Jeder abgeschlossene Kauf landet als Purchase-Datensatz in Supabase und schaltet den Agenten im Workspace des Käufers frei.",
  },
  {
    title: "6. Verkäufe & Einnahmen verfolgen",
    body: "Im Developer Dashboard (/dashboard) siehst du pro Agent die Anzahl der Verkäufe und die Einnahmen in Echtzeit, plus eine Gesamtübersicht oben auf der Seite. Auszahlungen an dein Bankkonto sind derzeit noch nicht verfügbar.",
  },
  {
    title: "7. Bewertungen",
    body: "Nur Käufer eines Agenten können ihn bewerten (1–5 Sterne plus Kommentar) — das wird sowohl in der Datenbank (Row Level Security) als auch im Formular erzwungen.",
  },
];

export default function DeveloperDocs() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-sm text-blue-400">Developer platform</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">So veröffentlichst du einen Agenten.</h1>
        <p className="mt-4 text-zinc-400">
          Vom Konto bis zum ersten Verkauf — der komplette Weg, ohne Code oder SDK.
        </p>

        <div className="mt-10 space-y-4">
          {steps.map((step) => (
            <div key={step.title} className="panel rounded-2xl p-6">
              <h2 className="font-medium">{step.title}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/register" className="rounded-lg bg-blue-500 px-5 py-3 text-sm font-medium hover:bg-blue-400">
            Jetzt registrieren
          </Link>
          <Link href="/dashboard" className="rounded-lg border border-white/15 px-5 py-3 text-sm font-medium hover:bg-white/5">
            Zum Dashboard
          </Link>
        </div>
      </main>
    </>
  );
}
