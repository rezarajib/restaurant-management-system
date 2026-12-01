import { motion } from "framer-motion";

export default function MarqueeTicker({ items = [] }) {
  if (!items.length) return null;
  const loopList = [...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden border-y border-[#231912]/10 bg-[#F5A623] py-3.5 text-[#231912]">
      <motion.div
        className="flex w-max items-center gap-8 pr-8"
        animate={{ x: ["0%", "-33.333%"] }}
        transition={{ repeat: Infinity, repeatType: "loop", duration: 22, ease: "linear" }}
      >
        {loopList.map((text, i) => (
          <div key={`${text}-${i}`} className="flex items-center gap-8">
            <span className="font-serif text-lg font-bold italic">Miro</span>
            <span className="text-sm font-medium sm:text-base">{text}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}