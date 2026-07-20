import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06070a]/85 backdrop-blur-xl"><div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6"><Link href="/" className="flex items-center gap-2 font-semibold tracking-tight"><span className="grid h-7 w-7 place-items-center rounded-lg bg-blue-500 text-sm text-white">A</span>Agentix</Link><nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex"><Link href="/marketplace" className="hover:text-white">Marketplace</Link><Link href="/pricing" className="hover:text-white">Pricing</Link><Link href="/developers" className="hover:text-white">Developers</Link></nav><div className="flex items-center gap-3 text-sm"><Link href="/login" className="text-zinc-300 hover:text-white">Log in</Link><Link href="/workspace" className="rounded-lg bg-white px-3.5 py-2 font-medium text-black hover:bg-zinc-200">Start building <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" /></Link></div></div></header>;
}
