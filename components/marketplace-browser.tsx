"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AgentCard } from "@/components/agent-card";
import type { Agent, Category } from "@/lib/types";

const PAGE_SIZE = 6;
type PriceFilter = "all" | "free" | "paid";
type SortOrder = "newest" | "updated" | "rating";

export function MarketplaceBrowser({ agents, categories }: { agents: Agent[]; categories: Category[] }) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string | "all">("all");
  const [price, setPrice] = useState<PriceFilter>("all");
  const [sort, setSort] = useState<SortOrder>("newest");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = agents.filter((agent) => {
      if (categoryId !== "all" && agent.category_id !== categoryId) return false;
      if (price === "free" && agent.price_cents !== 0) return false;
      if (price === "paid" && agent.price_cents === 0) return false;
      if (!q) return true;
      return (
        agent.name.toLowerCase().includes(q) ||
        agent.description.toLowerCase().includes(q) ||
        (agent.developer_name ?? "").toLowerCase().includes(q)
      );
    });
    result = [...result].sort((a, b) => {
      if (sort === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
      if (sort === "updated") return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    return result;
  }, [agents, query, categoryId, price, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function updateAndResetPage<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setPage(1);
    };
  }

  return (
    <div>
      <div className="relative mt-8">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input
          value={query}
          onChange={(e) => updateAndResetPage(setQuery)(e.target.value)}
          placeholder="Search agents, developers, categories…"
          className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm outline-none placeholder:text-zinc-600 focus:border-blue-400"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          onClick={() => updateAndResetPage(setCategoryId)("all")}
          className={`rounded-full border px-3 py-1.5 text-sm ${categoryId === "all" ? "border-blue-400 bg-blue-500/15 text-blue-300" : "border-white/10 text-zinc-400"}`}
        >
          All agents
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => updateAndResetPage(setCategoryId)(c.id)}
            className={`rounded-full border px-3 py-1.5 text-sm ${categoryId === c.id ? "border-blue-400 bg-blue-500/15 text-blue-300" : "border-white/10 text-zinc-400"}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
        <label className="flex items-center gap-2">
          Price
          <select
            value={price}
            onChange={(e) => updateAndResetPage(setPrice)(e.target.value as PriceFilter)}
            className="rounded-lg border border-white/10 bg-black/20 px-2 py-1.5 text-white outline-none focus:border-blue-400"
          >
            <option value="all">All</option>
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          Sort
          <select
            value={sort}
            onChange={(e) => updateAndResetPage(setSort)(e.target.value as SortOrder)}
            className="rounded-lg border border-white/10 bg-black/20 px-2 py-1.5 text-white outline-none focus:border-blue-400"
          >
            <option value="newest">Newest</option>
            <option value="updated">Recently updated</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
        <span className="ml-auto text-xs text-zinc-500">
          {filtered.length} agent{filtered.length === 1 ? "" : "s"}
        </span>
      </div>

      {paged.length === 0 ? (
        <p className="mt-16 text-center text-sm text-zinc-500">No agents match your filters.</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paged.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2 text-sm">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`h-8 w-8 rounded-lg ${p === page ? "bg-blue-500 text-white" : "text-zinc-400 hover:bg-white/5"}`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
