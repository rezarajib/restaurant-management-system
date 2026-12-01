export default function MenuCategoryTabs({
  categories = [],
  activeCategory,
  onSelectCategory,
}) {
  if (!categories.length) return null;

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-6 border-b border-stone-200/80 sm:gap-8">
      {categories.map((category) => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            className={`cursor-pointer border-b-2 pb-3 text-xs font-medium transition sm:text-sm ${isActive
                ? "border-[#231912] text-[#231912]"
                : "border-transparent text-stone-400 hover:text-[#231912]"
              }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}