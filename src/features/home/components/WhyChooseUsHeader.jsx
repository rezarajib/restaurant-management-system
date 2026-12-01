import { motion, useReducedMotion } from "framer-motion";
import { Button, SectionHeader } from "../../../components/common";

export default function WhyChooseUsHeader({ data, onOpenBooking }) {
  const prefersReducedMotion = useReducedMotion();

  if (!data) return null;

  const ctaText = data.ctaLabel || "Book A Table";
  const headingText = [data.titleLine1, data.titleLine2]
    .filter(Boolean)
    .join(" ");

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="min-w-0 max-w-xl"
    >
      <SectionHeader
        eyebrow={data.eyebrow}
        title={
          <span
            id="why-choose-us-heading"
            className="block font-serif text-3xl leading-[1.15] font-normal text-stone-900 sm:text-4xl lg:text-[42px]"
          >
            {headingText}
          </span>
        }
      />

      <div className="mt-5">
        <Button variant="dark" onClick={onOpenBooking} aria-label={ctaText}>
          {ctaText}
        </Button>
      </div>
    </motion.div>
  );
}