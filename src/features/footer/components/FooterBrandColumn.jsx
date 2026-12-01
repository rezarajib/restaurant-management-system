export default function FooterBrandColumn({ brand }) {
  if (!brand) return null;

  return (
    <div className="lg:col-span-5">
      <a
        href="/"
        className="inline-block font-serif text-4xl italic font-bold tracking-tight text-[#231912] sm:text-5xl"
      >
        {brand.name}
      </a>
      <p className="mt-4 max-w-sm text-xs leading-relaxed text-stone-600 sm:text-sm">
        {brand.description}
      </p>
    </div>
  );
}