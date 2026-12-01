import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const VARIANTS = {
  amber: {
    outer:
      "border border-amber-400 bg-amber-400 text-stone-900 shadow-xs hover:border-stone-900 hover:bg-stone-900 hover:text-white",
    pill:
      "bg-white text-stone-900 group-hover:bg-amber-400 group-hover:text-stone-900",
    iconWrap: "text-stone-900 group-hover:text-white",
  },
  dark: {
    outer:
      "border border-stone-900/15 bg-stone-900 text-white shadow-xs hover:border-stone-900 hover:bg-white hover:text-stone-900 hover:shadow-md",
    pill:
      "bg-white text-stone-900 group-hover:bg-stone-900 group-hover:text-white",
    iconWrap: "text-white group-hover:text-stone-900",
  },
};

export function Button({
  children,
  variant = "dark",
  withArrow = true,
  icon = null,
  className = "",
  type = "button",
  disabled = false,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const styles = VARIANTS[variant] || VARIANTS.dark;
  const renderedIcon =
    icon || (withArrow ? <ArrowUpRight className="h-4 w-4" /> : null);

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={prefersReducedMotion || disabled ? undefined : { y: -1 }}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 450, damping: 28 }}
      className={`group inline-flex cursor-pointer items-center gap-2.5 rounded-full p-1 text-xs font-medium transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm ${styles.outer} ${className}`}
      {...props}
    >
      {children && (
        <span
          className={`rounded-full px-4 py-1.5 transition-colors duration-300 ${styles.pill}`}
        >
          {children}
        </span>
      )}

      {renderedIcon && (
        <span
          aria-hidden="true"
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${styles.iconWrap}`}
        >
          {renderedIcon}
        </span>
      )}
    </motion.button>
  );
}

export default Button;