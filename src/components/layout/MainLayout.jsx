import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import FooterSection from "../../features/footer/FooterSection";
import ReservationModal from "../../features/reservation/ReservationModal";
import { ScrollToTop } from "../common";

export default function MainLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#231912]">
      <ScrollToTop />
      <Navbar onOpenBooking={() => setBookingOpen(true)} />

      <main className={isHome ? "flex-1" : "flex-1 pt-24 lg:pt-28"}>
        <Outlet context={{ openBooking: () => setBookingOpen(true) }} />
      </main>

      <FooterSection />

      <ReservationModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}