import { motion } from "framer-motion";
import heroBgImg from "../../../assets/images/image 6.png";
import heroTableImg from "../../../assets/images/italian-platter.jpg";

export default function HeroBackground() {
  return (
    <div className="pointer-events-none select-none">
      <motion.img
        src={heroBgImg}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
        className="relative z-10 mx-auto mt-3 w-full max-w-3xl px-4 sm:mt-4"
        style={{ perspective: 1100 }}
      >
        <motion.img
          src={heroTableImg}
          alt="Reserved Italian Dining Table and Chairs"
          animate={{
            y: [0, -6, 0],
            scale: [1, 1.018, 1],
            rotateY: [-3.5, 3.5, -3.5],
          }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mx-auto block max-h-48 w-auto object-contain will-change-transform sm:max-h-56 lg:max-h-60"
        />
      </motion.div>
    </div>
  );
}