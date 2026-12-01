import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import "swiper/css";

import { useTestimonialsData } from "../../hooks/useTestimonialsData";
import TestimonialsHeader from "./components/TestimonialsHeader";
import TestimonialCard from "./components/TestimonialCard";
import TestimonialsControls from "./components/TestimonialsControls";

import oliviaAvatar from "../../assets/images/oliviaBrown.png";
import sophiaAvatar from "../../assets/images/sophiaMartin.png";
import jamesAvatar from "../../assets/images/jamesWilson.png";

const DEFAULT_REVIEWS = [
  {
    id: "olivia",
    avatarKey: "olivia",
    name: "Olivia Brown",
    role: "-Regular Guest",
    avatar: oliviaAvatar,
    rating: "4.7",
    quote:
      "“The homemade pasta and warm hospitality made our evening unforgettable. Easily our favorite Italian spot in town.”",
  },
  {
    id: "sophia",
    avatarKey: "sophia",
    name: "Sophia Martin",
    role: "-Regular Guest",
    avatar: sophiaAvatar,
    rating: "4.7",
    quote:
      "“Absolutely loved the food and atmosphere. Every dish tasted fresh, authentic, and thoughtfully prepared.”",
  },
  {
    id: "james",
    avatarKey: "james",
    name: "James Wilson",
    role: "-Regular Guest",
    avatar: jamesAvatar,
    rating: "4.7",
    quote:
      "“From the antipasto platter to dessert, every flavor was spot on. Great service and a cozy setting for family dinners.”",
  },
];

const AVATAR_LOOKUP = {
  olivia: oliviaAvatar,
  sophia: sophiaAvatar,
  james: jamesAvatar,
};

function getSlideVariant(slideIndex, activeSlideIndex, totalSlides) {
  if (totalSlides <= 1 || slideIndex === activeSlideIndex) return "center";
  const prevSlideIndex = (activeSlideIndex - 1 + totalSlides) % totalSlides;
  if (slideIndex === prevSlideIndex) return "left";
  return "right";
}

export default function TestimonialsSection() {
  const { data } = useTestimonialsData();
  const swiperRef = useRef(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(1);

  const sectionData = data?.testimonials ?? data;
  const rawReviews =
    Array.isArray(sectionData?.items) && sectionData.items.length > 0
      ? sectionData.items
      : DEFAULT_REVIEWS;

  const baseReviews = rawReviews.map((item, idx) => {
    const lookupKey = item.avatarKey || item.id;
    return {
      ...item,
      avatar:
        AVATAR_LOOKUP[lookupKey] ||
        item.avatar ||
        DEFAULT_REVIEWS[idx % DEFAULT_REVIEWS.length]?.avatar,
      key: item.id || `review-${idx}`,
    };
  });

  const loopSlides =
    baseReviews.length > 1 && baseReviews.length < 6
      ? [...baseReviews, ...baseReviews]
      : baseReviews;

  const baseTotal = baseReviews.length;
  const totalSlides = loopSlides.length;
  const activeDotIndex = baseTotal > 0 ? activeSlideIndex % baseTotal : 0;

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const handleSelectDot = (dotIdx) => {
    if (!swiperRef.current) return;
    swiperRef.current.slideToLoop(dotIdx);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full overflow-x-clip bg-stone-50 pt-24 pb-16 text-stone-900 sm:pt-28 sm:pb-20 lg:pb-24"
    >
      <TestimonialsHeader
        eyebrow={sectionData?.eyebrow}
        title={sectionData?.title}
        subtitle={sectionData?.subtitle}
      />

      <div className="mx-auto mt-12 max-w-7xl px-4 sm:mt-14 sm:px-6 lg:px-8">
        <Swiper
          modules={[Autoplay, Keyboard, A11y]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveSlideIndex(swiper.realIndex);
          }}
          initialSlide={baseTotal > 1 ? 1 : 0}
          centeredSlides
          loop={totalSlides >= 3}
          speed={750}
          autoplay={{
            delay: 3200,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          grabCursor
          keyboard={{ enabled: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 32,
            },
          }}
          className="!overflow-visible py-6"
        >
          {loopSlides.map((review, index) => {
            const variant = getSlideVariant(index, activeSlideIndex, totalSlides);

            return (
              <SwiperSlide key={`${review.key}-${index}`}>
                <TestimonialCard
                  review={review}
                  variant={variant}
                  onSelect={() => swiperRef.current?.slideToLoop(index)}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <TestimonialsControls
        total={baseTotal}
        activeIndex={activeDotIndex}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelect={handleSelectDot}
      />
    </section>
  );
}