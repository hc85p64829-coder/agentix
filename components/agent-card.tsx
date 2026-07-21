import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import type { Agent } from "@/lib/types";

function formatPrice(cents: number) {
  return cents === 0 ? "Free" : `$${(cents / 100).toFixed(0)}`;
}

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Link
      href={`/marketplace/${agent.id}`}
      className="panel group block rounded-2xl p-5 transition hover:-translate-y-1 hover:border-blue-400/50 hover:bg-white/[.055]"
    >
      <div className="flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl text-lg" style={{ background: agent.color }}>
          ✦
        </span>
        <ArrowUpRight className="h-5 w-5 text-zinc-600 transition group-hover:text-blue-400" />
      </div>
      <p className="mt-6 text-xs text-blue-400">{formatPrice(agent.price_cents)}</p>
      <h3 className="mt-1 font-semibold">{agent.name}</h3>
      <p className="mt-2 min-h-10 text-sm leading-5 text-zinc-400">{agent.description}</p>
      <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4 text-xs text-zinc-500">
        <span>{agent.developer_name ?? "Agentix Verified"}</span>
        <span className="flex items-center gap-1">
          <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
          {agent.rating ?? "New"}
          {agent.review_count ? ` (${agent.review_count})` : ""}
        </span>
      </div>
    </Link>
  );
}
