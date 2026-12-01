import { motion, useReducedMotion } from "framer-motion";

export default function TestimonialsHeader({
  eyebrow = "Testimonials",
  title = "What Our Guests Say",
  subtitle = "Real stories and experiences from guests who keep coming back for more.",
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mx-auto max-w-2xl px-4 text-center"
    >
      <div className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 sm:text-sm">
        <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2
        id="testimonials-heading"
        className="mt-2 font-serif text-3xl leading-tight font-normal text-stone-900 sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>

      {subtitle && (
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-stone-600 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}