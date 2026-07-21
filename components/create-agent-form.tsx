"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Category } from "@/lib/types";

export function CreateAgentForm({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [price, setPrice] = useState("0");
  const [color, setColor] = useState("#2563eb");
  const [featuresText, setFeaturesText] = useState("");
  const [screenshotsText, setScreenshotsText] = useState("");
  const [docsUrl, setDocsUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/agents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        description,
        categoryId,
        priceCents: Math.round(Number(price) * 100),
        color,
        docsUrl,
        features: featuresText.split("\n").map((f) => f.trim()).filter(Boolean),
        screenshots: screenshotsText.split("\n").map((s) => s.trim()).filter(Boolean),
      }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error ?? "Something went wrong.");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="panel mt-8 space-y-4 rounded-2xl p-5">
      <label className="block text-sm text-zinc-400">
        Name
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-white outline-none focus:border-blue-400"
        />
      </label>
      <label className="block text-sm text-zinc-400">
        Beschreibung
        <textarea
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-2 h-24 w-full resize-none rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-white outline-none focus:border-blue-400"
        />
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label className="block text-sm text-zinc-400">
          Kategorie
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-white outline-none focus:border-blue-400"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-zinc-400">
          Preis (USD, 0 = kostenlos)
          <input
            type="number"
            min="0"
            step="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-white outline-none focus:border-blue-400"
          />
        </label>
      </div>
      <label className="block text-sm text-zinc-400">
        Akzentfarbe
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="mt-2 h-10 w-20 rounded-lg border border-white/10 bg-black/20"
        />
      </label>
      <label className="block text-sm text-zinc-400">
        Features (eine Zeile pro Feature)
        <textarea
          value={featuresText}
          onChange={(e) => setFeaturesText(e.target.value)}
          className="mt-2 h-20 w-full resize-none rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-white outline-none focus:border-blue-400"
        />
      </label>
      <label className="block text-sm text-zinc-400">
        Screenshots (eine Bild-URL pro Zeile)
        <textarea
          value={screenshotsText}
          onChange={(e) => setScreenshotsText(e.target.value)}
          className="mt-2 h-20 w-full resize-none rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-white outline-none focus:border-blue-400"
        />
      </label>
      <label className="block text-sm text-zinc-400">
        Dokumentation (URL, optional)
        <input
          value={docsUrl}
          onChange={(e) => setDocsUrl(e.target.value)}
          className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-white outline-none focus:border-blue-400"
        />
      </label>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button type="submit" disabled={loading} className="w-full rounded-lg bg-blue-500 py-2.5 text-sm font-medium disabled:opacity-60">
        {loading ? "Veröffentlichen…" : "Veröffentlichen"}
      </button>
    </form>
  );
}
