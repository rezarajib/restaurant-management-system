import { ChevronDown } from "lucide-react";

export default function SelectField({
  label,
  options = [],
  error,
  id,
  className = "",
  ...props
}) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-[#231912]">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={id}
          className={`w-full cursor-pointer appearance-none rounded-xl border bg-white px-4 py-2.5 pr-10 text-sm text-[#231912] focus:outline-none focus:ring-2 ${error
              ? "border-red-400 focus:ring-red-200"
              : "border-stone-200 focus:border-[#231912] focus:ring-[#231912]/10"
            }`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-stone-500" />
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}