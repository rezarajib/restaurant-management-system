import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FaqAccordionItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-stone-200/80 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition hover:opacity-85"
      >
        <span className="font-serif text-xl leading-snug font-normal text-[#231912] sm:text-2xl">
          {item.question}
        </span>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5A623]/70 text-[#F5A623] transition duration-200">
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"
              }`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="max-w-3xl pb-6 text-sm leading-relaxed text-stone-600 sm:text-base">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}