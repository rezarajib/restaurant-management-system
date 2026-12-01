import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SpecialRating from "./SpecialRating";

export default function SpecialContent({
  dish,
  onOrderClick,
  onExploreClick,
  onReviewsClick,
}) {
  if (!dish) return null;

  const orderLabel = dish.primaryCtaLabel || dish.orderLabel || "Order Now";
  const exploreLabel = dish.secondaryCtaLabel || dish.exploreLabel || "Explore More";
  const reviewQuote =
    dish.reviewQuote ||
    dish.review?.quote ||
    "“Absolutely delicious! Every bite was full of flavor. The combination of fresh ingredients, premium cheeses, and cured meats made it a perfect sharing platter.”";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="max-w-xl"
    >
      <div className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 sm:text-sm">
        <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
        <span>{dish.eyebrow || "Chef's"}</span>
      </div>

      <h2 className="mt-1 font-serif text-4xl leading-[1.08] font-normal text-stone-900 sm:text-5xl lg:text-[56px]">
        {dish.heading || "Special"}
      </h2>

      <h3
        id="chef-special-heading"
        className="mt-4 font-serif text-xl font-medium text-stone-900 sm:text-2xl"
      >
        {dish.title || "Italian Antipasto Platter"}
      </h3>

      {dish.description && (
        <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
          {dish.description}
        </p>
      )}

      <SpecialRating
        rating={dish.rating ?? "4.7"}
        reviewCount={dish.reviewCount ?? 423}
        onReviewsClick={onReviewsClick}
      />

      {reviewQuote && (
        <blockquote className="mt-5 rounded-xl border border-stone-200/80 bg-white px-5 py-4 text-xs leading-relaxed italic text-stone-700 shadow-2xs sm:text-sm">
          {reviewQuote}
        </blockquote>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:gap-4">
        {/* Amber Double-Pill Button */}
        <motion.button
          type="button"
          onClick={onOrderClick}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          aria-label={orderLabel}
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-amber-400 bg-amber-400 p-1 text-xs font-medium text-stone-900 shadow-xs transition-colors duration-300 hover:border-stone-900 hover:bg-stone-900 hover:text-white sm:text-sm"
        >
          <span className="rounded-full bg-white px-4 py-1.5 text-stone-900 transition-colors duration-300 group-hover:bg-amber-400 group-hover:text-stone-900">
            {orderLabel}
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full text-stone-900 transition-colors duration-300 group-hover:text-white">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </motion.button>

        {/* Dark Double-Pill Button */}
        <motion.button
          type="button"
          onClick={onExploreClick}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          aria-label={exploreLabel}
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-stone-900/15 bg-stone-900 p-1 text-xs font-medium text-white shadow-xs transition-colors duration-300 hover:border-stone-900 hover:bg-white hover:shadow-md sm:text-sm"
        >
          <span className="rounded-full bg-white px-4 py-1.5 text-stone-900 transition-colors duration-300 group-hover:bg-stone-900 group-hover:text-white">
            {exploreLabel}
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full text-white transition-colors duration-300 group-hover:text-stone-900">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}