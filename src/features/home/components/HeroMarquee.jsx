import { motion } from "framer-motion";
import { MarqueeTicker } from "../../../components/common";

export default function HeroMarquee({ items = [] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="relative z-20 w-full overflow-x-clip bg-amber-400 text-stone-900"
    >
      <MarqueeTicker items={items} />
    </motion.div>
  );
}