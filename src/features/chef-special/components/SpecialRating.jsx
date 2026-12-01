import { Star } from "lucide-react";

function RatingStars({ rating = 4.7 }) {
  const filledCount = Math.round(Number(rating) || 5);

  return (
    <div
      className="inline-flex items-center gap-0.5 text-amber-400"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => (
        <Star
          key={starIndex}
          className={`h-3.5 w-3.5 ${starIndex <= filledCount
              ? "fill-amber-400 text-amber-400"
              : "fill-transparent text-amber-400/60"
            }`}
        />
      ))}
    </div>
  );
}

export default function SpecialRating({
  rating = "4.7",
  reviewCount = 423,
  onReviewsClick,
}) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
      <span className="font-semibold text-stone-900">{rating}</span>
      <RatingStars rating={rating} />
      <button
        type="button"
        onClick={onReviewsClick}
        className="cursor-pointer font-medium text-stone-900 underline underline-offset-4 transition-colors hover:text-amber-600"
      >
        {reviewCount} Reviews
      </button>
      <span className="font-semibold text-stone-900">{rating}</span>
      <RatingStars rating={rating} />
    </div>
  );
}