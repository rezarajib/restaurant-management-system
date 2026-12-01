import { useAboutData } from "../../hooks/useAboutData";
import StoryBlock from "./components/StoryBlock";
import ChefHighlights from "./components/ChefHighlights";

export default function AboutSection({ onOpenBooking }) {
  const { data, isLoading, isError } = useAboutData();

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {isLoading && <p className="py-10 text-center text-sm text-stone-500">Loading...</p>}
        {isError && <p className="py-10 text-center text-sm text-red-600">Failed to load data.</p>}
        {data && (
          <>
            <StoryBlock story={data.story} onOpenBooking={onOpenBooking} />
            <ChefHighlights items={data.menuHighlights} />
          </>
        )}
      </div>
    </section>
  );
}