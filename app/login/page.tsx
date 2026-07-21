"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { createClient } from "@/lib/supabase/client";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) {
      setError("Authentication isn't configured yet. Add Supabase credentials to .env.local.");
      return;
    }
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/workspace");
    router.refresh();
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-[calc(100vh-64px)] max-w-md items-center px-6">
        <div className="w-full">
          <p className="text-sm text-blue-400">Welcome back</p>
          <h1 className="mt-2 text-3xl font-semibold">Log in to Agentix</h1>
          <form onSubmit={handleSubmit} className="panel mt-8 rounded-2xl p-5">
            <label className="text-sm text-zinc-400">
              Email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-white outline-none focus:border-blue-400"
                placeholder="you@company.com"
              />
            </label>
            <label className="mt-4 block text-sm text-zinc-400">
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-white outline-none focus:border-blue-400"
                placeholder="••••••••"
              />
            </label>
            {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="mt-5 w-full rounded-lg bg-blue-500 py-2.5 text-sm font-medium disabled:opacity-60"
            >
              {loading ? "Logging in…" : "Continue"}
            </button>
          </form>
          <p className="mt-5 text-center text-sm text-zinc-500">
            New to Agentix? <Link href="/register" className="text-blue-400">Create an account</Link>
          </p>
        </div>
      </main>
    </>
  );
}
