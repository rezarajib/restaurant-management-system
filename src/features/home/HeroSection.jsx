import { useHomeData } from "../../hooks/useHomeData";
import HeroBackground from "./components/HeroBackground";
import HeroContent from "./components/HeroContent";
import HeroMarquee from "./components/HeroMarquee";

export default function HeroSection() {
  const { data } = useHomeData();
  const hero = data?.hero;
  const marqueeItems = data?.marqueeItems;

  return (
    <section className="relative w-full overflow-x-clip bg-stone-50 text-stone-900">
      <div className="relative flex w-full flex-col justify-between pt-4">
        <HeroContent hero={hero} />
        <HeroBackground />
      </div>

      <HeroMarquee items={marqueeItems} />
    </section>
  );
}