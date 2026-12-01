import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Sprout, ChefHat, BellRing } from "lucide-react";

const ICON_MAP = {
  book: BookOpen,
  leaf: Sprout,
  chef: ChefHat,
  bell: BellRing,
};

export default function WhyChooseUsPillars({ pillars = [] }) {
  const prefersReducedMotion = useReducedMotion();

  if (!Array.isArray(pillars) || pillars.length === 0) return null;

  return (
    <div className="mt-6 grid grid-cols-1 divide-y divide-stone-200 border-t border-stone-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
      {pillars.map((pillar, index) => {
        if (!pillar?.title) return null;

        const IconComponent = ICON_MAP[pillar.icon] || BookOpen;

        return (
          <motion.article
            key={pillar.id || `${pillar.title}-${index}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              delay: prefersReducedMotion ? 0 : index * 0.06,
              ease: "easeOut",
            }}
            className="flex min-w-0 flex-col justify-start p-4 sm:p-5"
          >
            <div
              aria-hidden="true"
              className="mb-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-800"
            >
              <IconComponent className="h-4 w-4 stroke-[1.75]" />
            </div>

            <h3 className="text-sm font-semibold leading-snug text-stone-900 sm:text-base">
              {pillar.title}
            </h3>

            {pillar.description && (
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm">
                {pillar.description}
              </p>
            )}
          </motion.article>
        );
      })}
    </div>
  );
}