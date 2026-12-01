import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

function RatingStars({ rating = 4.7 }) {
  const filledCount = Math.round(Number(rating) || 5);

  return (
    <div
      className="inline-flex items-center gap-1 text-amber-400"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => (
        <Star
          key={starIndex}
          className={`h-4 w-4 ${starIndex <= filledCount
              ? "fill-amber-400 text-amber-400"
              : "fill-transparent text-amber-400"
            }`}
        />
      ))}
    </div>
  );
}

export default function TestimonialCard({
  review,
  variant = "center", // "left" | "center" | "right"
  onSelect,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (!review) return null;

  const isCenter = variant === "center";
  const isLeft = variant === "left";

  const motionTarget = prefersReducedMotion
    ? { opacity: 1, scale: 1, rotate: 0, y: 0 }
    : isCenter
      ? { opacity: 1, scale: 1.06, rotate: 0, y: -8 }
      : isLeft
        ? { opacity: 0.72, scale: 0.9, rotate: -4, y: 20 }
        : { opacity: 0.72, scale: 0.9, rotate: 4, y: 20 };

  const initials = (review.name || "G")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.article
      onClick={!isCenter ? onSelect : undefined}
      animate={motionTarget}
      whileHover={
        prefersReducedMotion
          ? undefined
          : isCenter
            ? { y: -12, scale: 1.07 }
            : { opacity: 0.95, scale: 0.93, y: 12 }
      }
      transition={{ type: "spring", stiffness: 240, damping: 24 }}
      className={`mx-auto flex w-full max-w-sm flex-col items-center rounded-3xl bg-white px-6 py-9 text-center transition-shadow duration-300 will-change-transform sm:px-8 sm:py-11 ${isCenter
          ? "relative z-30 cursor-grab shadow-2xl ring-2 ring-amber-400/40 active:cursor-grabbing"
          : "relative z-10 cursor-pointer shadow-sm ring-1 ring-stone-900/5"
        }`}
    >
      {/* Guest Avatar with subtle ring highlight when focused */}
      <div
        className={`relative h-20 w-20 overflow-hidden rounded-full bg-stone-100 transition-all duration-300 sm:h-24 sm:w-24 ${isCenter
            ? "ring-4 ring-amber-400/35 shadow-md"
            : "border-2 border-stone-100"
          }`}
      >
        {review.avatar ? (
          <img
            src={review.avatar}
            alt={review.name}
            loading="lazy"
            className="h-full w-full object-cover object-top select-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-serif text-lg font-semibold text-stone-700">
            {initials}
          </div>
        )}
      </div>

      <span className="mt-4 text-xs font-medium tracking-wide text-stone-500">
        {review.role || "-Regular Guest"}
      </span>

      <h3 className="mt-1 font-serif text-2xl font-normal text-stone-900 sm:text-[28px]">
        {review.name}
      </h3>

      <div className="mt-6 flex items-center justify-center gap-2 text-sm">
        <span className="font-semibold text-stone-900">
          {review.rating || "4.7"}
        </span>
        <RatingStars rating={review.rating || 4.7} />
      </div>

      <blockquote className="mt-4 text-sm leading-relaxed text-stone-700 sm:text-base">
        {review.quote}
      </blockquote>
    </motion.article>
  );
}