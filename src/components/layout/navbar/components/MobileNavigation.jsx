import { NavLink, useLocation } from "react-router-dom";

export default function MobileNavigation({
  isOpen,
  onClose,
  onOpenBooking,
  links = [],
  ctaLabel = "Book A Table",
}) {
  const { pathname, hash } = useLocation();

  if (!isOpen) return null;

  return (
    <div className="border-t border-stone-200/80 bg-[#FAF8F5] px-4 py-4 md:hidden">
      <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
        {links.map((item) => {
          const [itemPath, itemHash] = item.to.split("#");
          const normalizedPath = itemPath || "/";
          const isActive = itemHash
            ? pathname === normalizedPath && hash === `#${itemHash}`
            : pathname === normalizedPath && !hash;

          return (
            <NavLink
              key={item.label}
              to={item.to}
              onClick={onClose}
              className={`rounded-full px-4 py-2.5 text-sm font-medium transition ${isActive
                  ? "bg-[#231912] text-white"
                  : "text-[#231912]/80 hover:bg-[#231912]/8 hover:text-[#231912]"
                }`}
            >
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={() => {
          onClose();
          onOpenBooking?.();
        }}
        className="mt-4 w-full cursor-pointer rounded-full bg-[#231912] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#3a2a1e]"
      >
        {ctaLabel}
      </button>
    </div>
  );
}