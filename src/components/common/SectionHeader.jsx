export default function SectionHeader({ eyebrow, title, description, className = "" }) {
  return (
    <div className={className}>
      {eyebrow && (
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-stone-600 sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-serif text-3xl leading-tight font-normal text-[#231912] sm:text-4xl lg:text-[44px]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}