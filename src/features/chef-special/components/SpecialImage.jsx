import { motion, useReducedMotion } from "framer-motion";

export default function SpecialImage({ image, alt = "Chef's Special Dish" }) {
  const prefersReducedMotion = useReducedMotion();

  if (!image) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative flex items-center justify-center py-2"
    >
      <motion.img
        src={image}
        alt={alt}
        animate={
          prefersReducedMotion
            ? undefined
            : {
              y: [0, -6, 0],
              rotate: [-1, 1, -1],
            }
        }
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="mx-auto max-h-[380px] w-auto max-w-full object-contain drop-shadow-xl select-none will-change-transform sm:max-h-[450px] lg:max-h-[490px]"
      />
    </motion.div>
  );
}