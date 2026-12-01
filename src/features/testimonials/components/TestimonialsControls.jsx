import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function TestimonialsControls({
  total = 0,
  activeIndex = 0,
  onPrev,
  onNext,
  onSelect,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (total <= 1) return null;

  return (
    <div className="mt-10 flex items-center justify-center gap-4">
      <motion.button
        type="button"
        onClick={onPrev}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
        aria-label="Previous guest review"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-900/15 bg-white text-stone-900 shadow-2xs transition-colors duration-200 hover:border-stone-900 hover:bg-stone-900 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
      </motion.button>

      <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
        {Array.from({ length: total }).map((_, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show review ${idx + 1}`}
              onClick={() => onSelect(idx)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${isActive ? "w-6 bg-stone-900" : "w-2 bg-stone-300 hover:bg-stone-500"
                }`}
            />
          );
        })}
      </div>

      <motion.button
        type="button"
        onClick={onNext}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
        aria-label="Next guest review"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-900/15 bg-stone-900 text-white shadow-2xs transition-colors duration-200 hover:bg-amber-400 hover:text-stone-900"
      >
        <ArrowRight className="h-4 w-4" />
      </motion.button>
    </div>
  );
}