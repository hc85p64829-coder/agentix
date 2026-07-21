import { Star } from "lucide-react";
import type { Review } from "@/lib/types";

export function Reviews({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <p className="mt-4 text-sm text-zinc-500">No reviews yet — be the first to try this agent.</p>;
  }
  return (
    <div className="mt-4 space-y-4">
      {reviews.map((review) => (
        <div key={review.id} className="border-t border-white/10 pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">{review.reviewer_name}</span>
            <span className="text-xs text-zinc-500">{new Date(review.created_at).toLocaleDateString()}</span>
          </div>
          <div className="mt-1 flex gap-0.5">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? "fill-amber-300 text-amber-300" : "text-zinc-700"}`} />
            ))}
          </div>
          {review.comment && <p className="mt-2 text-sm leading-6 text-zinc-400">{review.comment}</p>}
        </div>
      ))}
    </div>
  );
}
