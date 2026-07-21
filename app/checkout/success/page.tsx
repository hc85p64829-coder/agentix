import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default async function CheckoutSuccess({
  searchParams,
}: {
  searchParams: Promise<{ agent?: string }>;
}) {
  const { agent } = await searchParams;
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-[calc(100vh-64px)] max-w-md flex-col items-center justify-center px-6 text-center">
        <CheckCircle2 className="h-12 w-12 text-emerald-400" />
        <h1 className="mt-6 text-3xl font-semibold">Payment successful</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-400">
          Your workspace has been unlocked{agent ? ` for ${agent}` : ""}. Head over to your workspace to start using it.
        </p>
        <Link href="/workspace" className="mt-8 rounded-lg bg-blue-500 px-6 py-3 text-sm font-medium hover:bg-blue-400">
          Go to workspace
        </Link>
      </main>
    </>
  );
}
