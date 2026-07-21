"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, Download, Paperclip, Settings, Sparkles, User } from "lucide-react";
import type { Agent } from "@/lib/types";

type Message = { role: "user" | "agent"; text: string };

export function WorkspaceShell({ agents, userName }: { agents: Agent[]; userName: string }) {
  const [selected, setSelected] = useState<Agent | null>(agents[0] ?? null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  function send() {
    if (!input.trim() || !selected) return;
    setMessages((m) => [
      ...m,
      { role: "user", text: input },
      { role: "agent", text: `${selected.name} received your request and is drafting a response.` },
    ]);
    setInput("");
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-7xl">
      <aside className="hidden w-60 flex-shrink-0 border-r border-white/10 px-4 py-8 md:block">
        <p className="px-2 text-xs uppercase tracking-widest text-zinc-500">My agents</p>
        <nav className="mt-3 space-y-1">
          {agents.length === 0 && <p className="px-2 text-sm text-zinc-500">No agents yet.</p>}
          {agents.map((agent) => (
            <button
              key={agent.id}
              onClick={() => setSelected(agent)}
              className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm ${selected?.id === agent.id ? "bg-blue-500/15 text-blue-300" : "text-zinc-400 hover:bg-white/5"}`}
            >
              <span className="grid h-6 w-6 place-items-center rounded-md text-xs" style={{ background: agent.color }}>
                ✦
              </span>
              {agent.name}
            </button>
          ))}
        </nav>
        <p className="mt-8 px-2 text-xs uppercase tracking-widest text-zinc-500">Verlauf</p>
        <p className="mt-3 px-2 text-sm text-zinc-500">{messages.length === 0 ? "Noch keine Unterhaltungen." : `${messages.length} Nachrichten`}</p>
        <p className="mt-8 px-2 text-xs uppercase tracking-widest text-zinc-500">Dateien</p>
        <button className="mt-3 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-zinc-400 hover:bg-white/5">
          <Paperclip className="h-4 w-4" /> Dateien verwalten
        </button>
        <div className="mt-8 space-y-1 border-t border-white/10 pt-4">
          <Link href="/profile" className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-zinc-400 hover:bg-white/5">
            <Settings className="h-4 w-4" /> Einstellungen
          </Link>
          <Link href="/profile" className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-zinc-400 hover:bg-white/5">
            <User className="h-4 w-4" /> Profil
          </Link>
        </div>
      </aside>

      <main className="flex flex-1 flex-col px-6 py-10">
        <div>
          <p className="text-sm text-blue-400">Workspace</p>
          <h1 className="mt-1 text-2xl font-semibold">Hallo, {userName}.</h1>
        </div>

        {messages.length === 0 ? (
          <div className="mx-auto mt-16 w-full max-w-2xl text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-blue-500/15 text-blue-400">
              <Sparkles />
            </div>
            <h2 className="mt-5 text-2xl font-semibold">
              {selected ? `Was soll ${selected.name} für dich tun?` : "Kauf einen Agenten, um zu starten."}
            </h2>
            <p className="mt-2 text-sm text-zinc-500">Wähle einen Agenten, füge Kontext hinzu, und verwandle ein Ziel in Ergebnisse.</p>
          </div>
        ) : (
          <div className="mx-auto mt-10 w-full max-w-2xl flex-1 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`rounded-xl px-4 py-3 text-sm ${m.role === "user" ? "ml-auto max-w-sm bg-blue-500/20" : "panel max-w-md"}`}>
                {m.text}
              </div>
            ))}
            <button className="flex items-center gap-2 text-xs text-zinc-500 hover:text-white">
              <Download className="h-3.5 w-3.5" /> Verlauf exportieren
            </button>
          </div>
        )}

        <div className="mx-auto mt-8 w-full max-w-2xl">
          <div className="panel rounded-2xl p-3 text-left">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={!selected}
              className="h-24 w-full resize-none bg-transparent p-3 text-sm outline-none placeholder:text-zinc-600"
              placeholder={selected ? "Beschreibe, was du brauchst…" : "Kauf zuerst einen Agenten"}
            />
            <div className="flex justify-between">
              <button className="rounded-lg p-2 text-zinc-500 hover:bg-white/5">
                <Paperclip className="h-4 w-4" />
              </button>
              <button onClick={send} disabled={!selected} className="rounded-lg bg-blue-500 p-2 text-white disabled:opacity-50">
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
