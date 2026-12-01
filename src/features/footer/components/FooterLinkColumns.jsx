import { Link } from "react-router-dom";

export default function FooterLinkColumns({ columns = [] }) {
  if (!columns.length) return null;

  return (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:justify-items-end">
      {columns.map((col) => (
        <div key={col.heading} className="min-w-[110px]">
          <h3 className="font-serif text-xl font-normal text-[#231912]">
            {col.heading}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {(col.links || []).map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-xs text-stone-500 transition hover:text-[#231912] sm:text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}