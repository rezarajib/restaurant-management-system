import { useOutletContext } from "react-router-dom";
import AboutSection from "../../features/about/AboutSection";

export default function About() {
  const { openBooking } = useOutletContext() || {};
  return <AboutSection onOpenBooking={openBooking} />;
}