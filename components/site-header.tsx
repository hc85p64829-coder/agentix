"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Notifications } from "@/components/notifications";

export function SiteHeader() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    async function loadRole(uid: string) {
      const { data } = await supabase!.from("profiles").select("role").eq("id", uid).maybeSingle();
      setIsAdmin(data?.role === "admin");
    }

    supabase.auth.getUser().then(({ data: { user } }) => {
      setUserId(user?.id ?? null);
      if (user) loadRole(user.id);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user?.id ?? null);
      if (session?.user) loadRole(session.user.id);
      else setIsAdmin(false);
    });

    return () => subscription.subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06070a]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-blue-500 text-sm text-white">A</span>
          Agentix
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
          <Link href="/marketplace" className="hover:text-white">
            Marketplace
          </Link>
          <Link href="/pricing" className="hover:text-white">
            Pricing
          </Link>
          <Link href="/developers" className="hover:text-white">
            Developers
          </Link>
          {userId && (
            <Link href="/dashboard" className="hover:text-white">
              Dashboard
            </Link>
          )}
          {isAdmin && (
            <Link href="/admin" className="hover:text-white">
              Admin
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-3 text-sm">
          {userId ? (
            <>
              <Notifications userId={userId} />
              <Link href="/profile" className="text-zinc-300 hover:text-white">
                Profile
              </Link>
              <button onClick={handleLogout} className="rounded-lg bg-white px-3.5 py-2 font-medium text-black hover:bg-zinc-200">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-zinc-300 hover:text-white">
                Log in
              </Link>
              <Link href="/workspace" className="rounded-lg bg-white px-3.5 py-2 font-medium text-black hover:bg-zinc-200">
                Start building <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
