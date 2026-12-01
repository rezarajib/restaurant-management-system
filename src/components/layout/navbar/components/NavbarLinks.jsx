import { NavLink, useLocation } from "react-router-dom";

export default function NavbarLinks({ links = [] }) {
  const { pathname, hash } = useLocation();

  return (
    <nav className="hidden items-center gap-1 md:flex lg:gap-2" aria-label="Primary Navigation">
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
            className={`rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 lg:text-sm ${isActive
                ? "bg-[#231912] text-white shadow-xs"
                : "text-[#231912]/80 hover:bg-[#231912]/8 hover:text-[#231912]"
              }`}
          >
            {item.label}
          </NavLink>
        );
      })}
    </nav>
  );
}