import { SiteHeader } from "@/components/site-header";
import { MarketplaceBrowser } from "@/components/marketplace-browser";
import { listAgents, getCategories } from "@/lib/agents";

export default async function Marketplace() {
  const [agents, categories] = await Promise.all([listAgents(), getCategories()]);
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-sm text-blue-400">Marketplace</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Find an agent for anything.</h1>
        <MarketplaceBrowser agents={agents} categories={categories} />
      </main>
    </>
  );
}
