import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { AgentCard } from "@/components/agent-card";
import { listAgents } from "@/lib/agents";

export default async function Home() {
  const agents = await listAgents();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mesh overflow-hidden border-b border-white/10">
          <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 text-center md:pb-32 md:pt-32">
            <h1 className="mx-auto mt-8 max-w-5xl text-6xl font-bold tracking-[-0.06em] leading-none md:text-8xl">
              The Marketplace
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                for AI Agents
              </span>
            </h1>
            <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-zinc-400">
              Discover powerful AI agents built by developers around the world. Deploy them
              instantly, automate repetitive work, and let intelligent agents collaborate to
              grow your business.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Link
                href="/marketplace"
                className="group rounded-xl bg-blue-500 px-7 py-4 font-semibold transition hover:scale-105 hover:bg-blue-400"
              >
                Explore Marketplace
                <ArrowRight className="ml-2 inline h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="/developers"
                className="rounded-xl border border-white/10 bg-white/5 px-7 py-4 transition hover:bg-white/10"
              >
                Become a Developer
              </Link>
            </div>
            <div className="mt-20 grid grid-cols-2 gap-8 text-center md:grid-cols-4">
              <div>
                <h2 className="text-4xl font-bold text-blue-400">2.5K+</h2>
                <p className="mt-2 text-zinc-500">AI Agents</p>
              </div>
              <div>
                <h2 className="text-4xl font-bold text-blue-400">120K+</h2>
                <p className="mt-2 text-zinc-500">Tasks Completed</p>
              </div>
              <div>
                <h2 className="text-4xl font-bold text-blue-400">350+</h2>
                <p className="mt-2 text-zinc-500">Developers</p>
              </div>
              <div>
                <h2 className="text-4xl font-bold text-blue-400">99.9%</h2>
                <p className="mt-2 text-zinc-500">Reliability</p>
              </div>
            </div>
          </div>
        </section>
        <section className="border-y border-white/10 bg-white/[0.02] py-12">
          <p className="text-center text-sm uppercase tracking-[0.3em] text-zinc-500">
            Built for modern teams
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-12 text-lg font-semibold text-zinc-500">
            <span>OpenAI</span>
            <span>Anthropic</span>
            <span>Stripe</span>
            <span>Supabase</span>
            <span>Vercel</span>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-blue-400">Featured agents</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">Meet your new team.</h2>
            </div>
            <Link href="/marketplace" className="hidden text-sm text-zinc-400 hover:text-white sm:block">
              View all agents →
            </Link>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {agents.slice(0, 3).map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs text-zinc-600">
        © 2026 Agentix, Inc. Built for the agentic era.
      </footer>
    </>
  );
}
