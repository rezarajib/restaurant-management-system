import { motion, useReducedMotion } from "framer-motion";
import { useHomeData } from "../../hooks/useHomeData";
import platterImg from "../../assets/images/italian-platter.jpg";
import WhyChooseUsHeader from "./components/WhyChooseUsHeader";
import WhyChooseUsStats from "./components/WhyChooseUsStats";
import WhyChooseUsPillars from "./components/WhyChooseUsPillars";

export default function WhyChooseUsSection({ onOpenBooking }) {
  const { data, isLoading, isError } = useHomeData();
  const prefersReducedMotion = useReducedMotion();
  const sectionData = data?.whyChooseUs;

  if (isError || (!isLoading && !sectionData)) return null;

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="w-full bg-white py-14 text-stone-900 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <WhyChooseUsHeader
            data={sectionData}
            onOpenBooking={onOpenBooking}
          />
          <WhyChooseUsStats stats={sectionData?.stats ?? []} />
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl bg-stone-100 shadow-xs">
            <motion.img
              src={platterImg}
              alt="Reserved Italian dining table and chairs"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                    scale: [1, 1.025, 1],
                    y: [0, -4, 0],
                  }
              }
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-60 w-full object-cover will-change-transform sm:h-72 lg:h-80"
            />
          </div>

          <WhyChooseUsPillars pillars={sectionData?.pillars ?? []} />
        </div>
      </div>
    </section>
  );
}