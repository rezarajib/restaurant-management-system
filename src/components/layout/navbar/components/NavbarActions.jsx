import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "../../../common/Button";

export default function NavbarActions({
  ctaLabel = "Book A Table",
  onOpenBooking,
  mobileOpen,
  onToggleMobile,
}) {
  return (
    <div className="flex items-center gap-3">
      <Button variant="dark" onClick={onOpenBooking}>
        {ctaLabel}
      </Button>

      <motion.button
        type="button"
        onClick={onToggleMobile}
        whileTap={{ scale: 0.93 }}
        aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
        aria-expanded={mobileOpen}
        className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-900/15 bg-white text-stone-900 shadow-2xs transition-colors duration-200 hover:border-amber-400 hover:bg-amber-400/15 md:hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          {mobileOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              <X className="h-5 w-5" />
            </motion.span>
          ) : (
            <motion.span
              key="menu"
              initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              <Menu className="h-5 w-5" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}