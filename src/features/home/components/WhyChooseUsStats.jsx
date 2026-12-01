import { motion, useReducedMotion } from "framer-motion";

export default function WhyChooseUsStats({ stats = [] }) {
  const prefersReducedMotion = useReducedMotion();

  if (!Array.isArray(stats) || stats.length === 0) return null;

  return (
    <dl className="mt-8 divide-y divide-stone-200 border-t border-b border-stone-200 lg:mt-10">
      {stats.map((item, index) => {
        if (!item?.label) return null;

        return (
          <motion.div
            key={item.id || `${item.label}-${index}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.35,
              delay: prefersReducedMotion ? 0 : index * 0.06,
              ease: "easeOut",
            }}
            whileHover={prefersReducedMotion ? undefined : { x: 3 }}
            className="group flex items-center justify-between gap-4 py-3.5 sm:py-4"
          >
            <dt className="min-w-0 text-sm font-medium leading-snug text-stone-800 sm:text-base">
              {item.label}
            </dt>
            <dd className="shrink-0 font-serif text-xl font-semibold text-stone-900 transition-colors duration-200 group-hover:text-amber-500 sm:text-2xl">
              {item.value}
            </dd>
          </motion.div>
        );
      })}
    </dl>
  );
}