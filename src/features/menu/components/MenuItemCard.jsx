import { motion } from "framer-motion";
import { Plus } from "lucide-react";

export default function MenuItemCard({ item, onAdd }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="flex flex-col justify-between rounded-2xl border border-stone-100 bg-[#FAF8F5]/60 p-3 transition hover:border-stone-200 hover:bg-white hover:shadow-sm"
    >
      <div>
        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone-100">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />
        </div>

        <h3 className="mt-3.5 font-serif text-lg font-normal text-[#231912]">
          {item.name}
        </h3>

        {item.subtitle && (
          <p className="mt-0.5 text-xs text-stone-400">
            {item.subtitle}
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between pt-1">
        <span className="text-sm font-medium text-[#231912]">
          {item.price}
        </span>

        <button
          type="button"
          onClick={() => onAdd?.(item)}
          aria-label={`Add ${item.name}`}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-stone-700 transition hover:bg-[#F5A623] hover:text-[#231912]"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}