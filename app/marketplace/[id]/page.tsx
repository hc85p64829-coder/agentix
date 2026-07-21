import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Star } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { BuyButton } from "@/components/buy-button";
import { Reviews } from "@/components/reviews";
import { ReviewForm } from "@/components/review-form";
import { getAgent, getReviews, hasPurchased } from "@/lib/agents";

function formatPrice(cents: number) {
  return cents === 0 ? "Free" : `$${(cents / 100).toFixed(0)}`;
}

export default async function AgentDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const agent = await getAgent(id);
  if (!agent) notFound();

  const [reviews, purchased] = await Promise.all([getReviews(id), hasPurchased(id)]);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <Link href="/marketplace" className="text-sm text-zinc-500 hover:text-white">
          <ArrowLeft className="mr-1 inline h-4 w-4" />
          Back to marketplace
        </Link>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_330px]">
          <section>
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-2xl text-2xl" style={{ background: agent.color }}>
                ✦
              </span>
              <div>
                <p className="text-sm text-blue-400">v{agent.version}</p>
                <h1 className="text-3xl font-semibold">{agent.name}</h1>
              </div>
            </div>
            <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">{agent.description}</p>

            {agent.features.length > 0 && (
              <div className="mt-10 border-t border-white/10 pt-8">
                <h2 className="font-medium">What it does</h2>
                <ul className="mt-4 space-y-3 text-sm text-zinc-400">
                  {agent.features.map((feature) => (
                    <li key={feature}>
                      <Check className="mr-2 inline h-4 w-4 text-blue-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {agent.screenshots.length > 0 && (
              <div className="mt-10 border-t border-white/10 pt-8">
                <h2 className="font-medium">Screenshots</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {agent.screenshots.map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src} src={src} alt={`${agent.name} screenshot`} className="rounded-xl border border-white/10" />
                  ))}
                </div>
              </div>
            )}

            <div className="mt-10 border-t border-white/10 pt-8">
              <div className="flex items-center justify-between">
                <h2 className="font-medium">
                  Reviews {agent.review_count ? `(${agent.review_count})` : ""}
                </h2>
                {agent.rating && (
                  <span className="flex items-center gap-1 text-sm text-zinc-400">
                    <Star className="h-4 w-4 fill-amber-300 text-amber-300" /> {agent.rating}
                  </span>
                )}
              </div>
              <Reviews reviews={reviews} />
              {purchased ? (
                <ReviewForm agentId={agent.id} />
              ) : (
                <p className="mt-4 text-sm text-zinc-500">Purchase this agent to leave a review.</p>
              )}
            </div>
          </section>

          <aside className="panel h-fit rounded-2xl p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">Price</span>
              <strong>{formatPrice(agent.price_cents)}</strong>
            </div>
            <BuyButton agentId={agent.id} free={agent.price_cents === 0} />
            <div className="mt-5 border-t border-white/10 pt-4 text-sm text-zinc-500">
              <p className="flex justify-between">
                <span>Built by {agent.developer_name}</span>
              </p>
              {agent.docs_url && (
                <a href={agent.docs_url} className="mt-3 block text-blue-400 hover:underline">
                  Documentation →
                </a>
              )}
              <Link href="/developers" className="mt-3 block text-blue-400 hover:underline">
                Support →
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
