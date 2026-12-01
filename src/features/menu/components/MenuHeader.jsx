export default function MenuHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p className="text-xs font-medium tracking-wide text-stone-500 sm:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-serif text-4xl leading-tight font-normal text-[#231912] sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-xs leading-relaxed text-stone-500 sm:text-sm">
          {subtitle}
        </p>
      )}
    </div>
  );
}