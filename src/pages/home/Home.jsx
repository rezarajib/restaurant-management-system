import { useOutletContext } from "react-router-dom";
import HeroSection from "../../features/home/HeroSection";
import WhyChooseUsSection from "../../features/home/WhyChooseUsSection";
import ChefSpecialSection from "../../features/chef-special/ChefSpecialSection";
import MenuSection from "../../features/menu/MenuSection";
import TestimonialsSection from "../../features/testimonials/TestimonialsSection";
import FaqSection from "../../features/faq/FaqSection";

export default function Home() {
  const { openBooking } = useOutletContext() || {};

  return (
    <>
      <HeroSection />
      <WhyChooseUsSection onOpenBooking={openBooking} />
      <ChefSpecialSection onOpenBooking={openBooking} />
      <MenuSection onSelectItem={openBooking} />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
}