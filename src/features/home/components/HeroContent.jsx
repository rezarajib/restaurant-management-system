import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../../../components/common";

export default function HeroContent({ hero }) {
  const navigate = useNavigate();
  if (!hero) return null;

  const handleCtaClick = () => {
    const target = hero.ctaTo || "#menu";

    if (target.startsWith("#")) {
      const el = document.getElementById(target.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    navigate(target);
  };

  return (
    <div className="relative z-10 mx-auto max-w-3xl px-4 pt-20 text-center sm:pt-24">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="inline-block rounded-full bg-stone-900 px-5 py-1.5 text-xs font-medium text-stone-100"
      >
        {hero.badge}
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="mt-3 font-serif text-4xl leading-tight font-normal text-stone-900 sm:text-5xl lg:text-[58px]"
      >
        {hero.titleLine1}
        <br />
        {hero.titleLine2}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.14 }}
        className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-600"
      >
        {hero.subtitle}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="mt-4 flex justify-center"
      >
        <Button variant="amber" onClick={handleCtaClick}>
          {hero.ctaLabel}
        </Button>
      </motion.div>
    </div>
  );
}