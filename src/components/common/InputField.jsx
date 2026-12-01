export default function InputField({ label, error, id, className = "", ...props }) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-[#231912]">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#231912] placeholder:text-stone-400 focus:outline-none focus:ring-2 ${error
            ? "border-red-400 focus:ring-red-200"
            : "border-stone-200 focus:border-[#231912] focus:ring-[#231912]/10"
          }`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}