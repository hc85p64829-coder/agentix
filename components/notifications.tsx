"use client";

import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Notification } from "@/lib/types";

export function Notifications({ userId }: { userId: string }) {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    supabase
      .from("notifications")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(10)
      .then(({ data }) => setNotifications((data as Notification[]) ?? []));
  }, [userId]);

  const unread = notifications.filter((n) => !n.read).length;

  async function markAllRead() {
    setOpen((v) => !v);
    if (unread === 0) return;
    const supabase = createClient();
    if (!supabase) return;
    await supabase.from("notifications").update({ read: true }).eq("user_id", userId).eq("read", false);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <div className="relative">
      <button onClick={markAllRead} className="relative rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white">
        <Bell className="h-4.5 w-4.5" />
        {unread > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-blue-400" />}
      </button>
      {open && (
        <div className="panel absolute right-0 top-12 z-50 w-80 rounded-2xl p-3">
          <p className="px-2 text-xs uppercase tracking-widest text-zinc-500">Benachrichtigungen</p>
          {notifications.length === 0 ? (
            <p className="mt-3 px-2 text-sm text-zinc-500">Keine Benachrichtigungen.</p>
          ) : (
            <div className="mt-2 max-h-80 space-y-1 overflow-auto">
              {notifications.map((n) => (
                <div key={n.id} className="rounded-lg px-2 py-2 text-sm hover:bg-white/5">
                  <p className="text-zinc-300">{n.message}</p>
                  <p className="mt-1 text-xs text-zinc-600">{new Date(n.created_at).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
