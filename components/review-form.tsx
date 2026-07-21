"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";

export function ReviewForm({ agentId }: { agentId: string }) {
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agentId, rating, comment }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error ?? "Something went wrong.");
      return;
    }
    setSubmitted(true);
    router.refresh();
  }

  if (submitted) return <p className="mt-4 text-sm text-emerald-400">Thanks for your review!</p>;

  return (
    <form onSubmit={handleSubmit} className="mt-4 border-t border-white/10 pt-4">
      <div className="flex gap-1">
        {Array.from({ length: 5 }, (_, i) => i + 1).map((value) => (
          <button key={value} type="button" onClick={() => setRating(value)}>
            <Star className={`h-5 w-5 ${value <= rating ? "fill-amber-300 text-amber-300" : "text-zinc-700"}`} />
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience with this agent…"
        className="mt-3 h-20 w-full resize-none rounded-lg border border-white/10 bg-black/20 p-3 text-sm outline-none placeholder:text-zinc-600 focus:border-blue-400"
      />
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="mt-3 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium hover:bg-blue-400 disabled:opacity-60"
      >
        {loading ? "Submitting…" : "Submit review"}
      </button>
    </form>
  );
}
