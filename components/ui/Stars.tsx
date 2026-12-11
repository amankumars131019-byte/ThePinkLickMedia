import { Star } from "lucide-react";

export function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-1.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={i < rating ? "size-5 fill-star-gold text-star-gold" : "size-5 text-glass-border"}
        />
      ))}
    </div>
  );
}
