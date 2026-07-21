import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { CreateAgentForm } from "@/components/create-agent-form";
import { getCategories } from "@/lib/agents";
import { getCurrentProfile } from "@/lib/profile";

export default async function NewAgent() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  if (profile.role === "user") redirect("/dashboard");

  const categories = await getCategories();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-6 py-16">
        <p className="text-sm text-blue-400">Agent erstellen</p>
        <h1 className="mt-2 text-3xl font-semibold">Veröffentliche einen neuen Agenten.</h1>
        <p className="mt-3 text-sm text-zinc-400">Dein Agent wird nach der Prüfung durch das Agentix-Team im Marketplace sichtbar.</p>
        <CreateAgentForm categories={categories} />
      </main>
    </>
  );
}
