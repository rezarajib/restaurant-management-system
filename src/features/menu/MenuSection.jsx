import { useMemo, useState } from "react";
import { useMenuData } from "../../hooks/useMenuData";
import MenuHeader from "./components/MenuHeader";
import MenuCategoryTabs from "./components/MenuCategoryTabs";
import MenuItemCard from "./components/MenuItemCard";

export default function MenuSection({ onSelectItem }) {
  const { data, isLoading, isError } = useMenuData();
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = useMemo(() => data?.categories ?? [], [data?.categories]);
  const items = useMemo(() => data?.items ?? [], [data?.items]);

  const activeCategory =
    selectedCategory && categories.includes(selectedCategory)
      ? selectedCategory
      : categories[0] || "";

  const filteredItems = useMemo(() => {
    if (!activeCategory) return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <section id="menu" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {isLoading && (
          <p className="py-12 text-center text-sm text-stone-500">
            Loading menu...
          </p>
        )}

        {isError && (
          <p className="py-12 text-center text-sm text-red-600">
            Could not load menu data.
          </p>
        )}

        {data && (
          <>
            <MenuHeader
              eyebrow={data.eyebrow}
              title={data.title}
              subtitle={data.subtitle}
            />

            <MenuCategoryTabs
              categories={categories}
              activeCategory={activeCategory}
              onSelectCategory={setSelectedCategory}
            />

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {filteredItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onAdd={onSelectItem}
                />
              ))}
            </div>

            {!filteredItems.length && (
              <p className="py-10 text-center text-sm text-stone-400">
                No dishes available in {activeCategory || "this category"} yet.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}