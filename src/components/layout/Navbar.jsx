import { useState } from "react";
import { useNavbarData } from "../../hooks/useNavbarData";
import NavbarBrand from "./navbar/components/NavbarBrand";
import NavbarLinks from "./navbar/components/NavbarLinks";
import NavbarActions from "./navbar/components/NavbarActions";
import MobileNavigation from "./navbar/components/MobileNavigation";

export default function Navbar({ onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data } = useNavbarData();

  return (
    <header className="fixed inset-x-0 top-0 z-40 w-full bg-[#FAF8F5]/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <NavbarBrand brand={data?.brand} logo={data?.logo} />
        <NavbarLinks links={data?.links} />
        <NavbarActions
          ctaLabel={data?.ctaLabel}
          onOpenBooking={onOpenBooking}
          mobileOpen={mobileOpen}
          onToggleMobile={() => setMobileOpen((prev) => !prev)}
        />
      </div>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenBooking={onOpenBooking}
        links={data?.links}
        ctaLabel={data?.ctaLabel}
      />
    </header>
  );
}