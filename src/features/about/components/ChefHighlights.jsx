export default function ChefHighlights({ items = [] }) {
  return (
    <div id="menu" className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
      {items.map((dish) => (
        <article
          key={dish.id}
          className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6 transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#F5A623] uppercase">
            <span>{dish.category}</span>
            <span className="font-serif text-lg text-[#231912]">{dish.price}</span>
          </div>
          <h3 className="mt-2 font-serif text-2xl font-normal text-[#231912]">{dish.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">{dish.description}</p>
        </article>
      ))}
    </div>
  );
}