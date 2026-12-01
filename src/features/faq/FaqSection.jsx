import { useState } from "react";
import { useFaqData } from "../../hooks/useFaqData";
import FaqHeader from "./components/FaqHeader";
import FaqAccordionItem from "./components/FaqAccordionItem";

export default function FaqSection() {
  const { data, isLoading, isError } = useFaqData();
  const [openIds, setOpenIds] = useState([]);

  const items = data?.items ?? [];
  const allowMultiple = Boolean(data?.allowMultiple);

  const handleToggle = (id) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (allowMultiple) {
        return exists ? prev.filter((itemId) => itemId !== id) : [...prev, id];
      }
      return exists ? [] : [id];
    });
  };

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {isLoading && (
          <p className="py-12 text-center text-sm text-stone-500">
            Loading frequently asked questions...
          </p>
        )}

        {isError && (
          <p className="py-12 text-center text-sm text-red-600">
            Could not load FAQ data.
          </p>
        )}

        {data && (
          <>
            <FaqHeader
              eyebrow={data.eyebrow}
              title={data.title}
              subtitle={data.subtitle}
            />

            <div className="mt-12 divide-y divide-stone-200/80 border-t border-stone-200/80">
              {items.map((item) => (
                <FaqAccordionItem
                  key={item.id}
                  item={item}
                  isOpen={openIds.includes(item.id)}
                  onToggle={() => handleToggle(item.id)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}