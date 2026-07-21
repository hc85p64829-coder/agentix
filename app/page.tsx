import Link from "next/link";
import { ArrowRight, Check, Play, ShieldCheck, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { AgentCard } from "@/components/agent-card";
import { agents } from "@/lib/agents";

export default function Home() { return <><SiteHeader /><main><section <h1 className="mx-auto mt-8 max-w-5xl text-6xl font-bold tracking-[-0.06em] leading-none md:text-8xl">
  The Marketplace
  <br />
  <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
    for AI Agents
  </span>
</h1>

<p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-zinc-400">
  Discover powerful AI agents built by developers around the world.
  Deploy them instantly, automate repetitive work, and let intelligent
  agents collaborate to grow your business.
</p>