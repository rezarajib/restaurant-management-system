import { useNavigate } from "react-router-dom";
import { useHomeData } from "../../hooks/useHomeData";
import platterShowcaseImg from "../../assets/images/italian-platter.jpg";
import SpecialImage from "./components/SpecialImage";
import SpecialContent from "./components/SpecialContent";

export default function ChefSpecialSection({ onOrderDish, onExploreDish }) {
  const { data, isError } = useHomeData();
  const navigate = useNavigate();

  const dish = data?.chefSpecial || data?.specialDish;

  if (isError || !dish) return null;

  const handleOrder = () => {
    if (typeof onOrderDish === "function") {
      onOrderDish(dish);
      return;
    }
    navigate("/menu");
  };

  const handleExplore = () => {
    if (typeof onExploreDish === "function") {
      onExploreDish(dish);
      return;
    }
    const target = dish.exploreTo || "/menu";
    if (target.startsWith("#")) {
      document.getElementById(target.slice(1))?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate(target);
  };

  const handleReviewsJump = () => {
    const el = document.getElementById("testimonials");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="chef-special"
      aria-labelledby="chef-special-heading"
      className="w-full bg-stone-50 py-16 text-stone-900 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <SpecialImage
            image={dish.image || platterShowcaseImg}
            alt={dish.title || "Italian Antipasto Platter"}
          />
        </div>

        <div className="lg:col-span-6">
          <SpecialContent
            dish={dish}
            onOrderClick={handleOrder}
            onExploreClick={handleExplore}
            onReviewsClick={handleReviewsJump}
          />
        </div>
      </div>
    </section>
  );
}