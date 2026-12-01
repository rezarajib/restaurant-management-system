export default function FooterNewsletter({
  newsletter,
  email,
  onEmailChange,
  onSubmit,
  submitted,
}) {
  if (!newsletter) return null;

  return (
    <div className="flex flex-col justify-between gap-6 border-b border-stone-200/80 pb-10 lg:flex-row lg:items-center">
      <div className="max-w-md">
        <h2 className="font-serif text-3xl font-normal text-[#231912] sm:text-4xl">
          {newsletter.title}
        </h2>
        <p className="mt-2.5 text-xs leading-relaxed text-stone-600 sm:text-sm">
          {newsletter.subtitle}
        </p>
      </div>

      <div className="w-full max-w-md">
        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder={newsletter.placeholder || "Enter your email..."}
            className="h-11 flex-1 rounded-xl border border-stone-200 bg-white px-4 text-xs text-[#231912] placeholder:text-stone-400 focus:border-[#F5A623] focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#F5A623] px-6 text-xs font-semibold text-[#231912] transition hover:bg-[#e59614] sm:text-sm"
          >
            {newsletter.buttonText || "Subscribe"}
          </button>
        </form>

        {submitted && (
          <p className="mt-2 text-xs font-medium text-emerald-700">
            {newsletter.successMessage || "Subscribed successfully!"}
          </p>
        )}
      </div>
    </div>
  );
}