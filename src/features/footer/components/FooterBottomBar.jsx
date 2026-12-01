function SocialSvg({ id }) {
  switch (id) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.99 1.99 0 1 0 5.27 7.48A1.99 1.99 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M21.5 6.6C20.8 6.9 20.05 7.12 19.26 7.22C20.07 6.73 20.69 5.96 20.98 5.05C20.22 5.5 19.38 5.82 18.49 6C17.77 5.23 16.75 4.75 15.62 4.75C13.45 4.75 11.69 6.51 11.69 8.68C11.69 8.99 11.72 9.29 11.79 9.58C8.52 9.42 5.63 7.85 3.69 5.47C3.35 6.05 3.16 6.73 3.16 7.45C3.16 8.81 3.85 10.02 4.91 10.72C4.27 10.7 3.66 10.52 3.13 10.23V10.28C3.13 12.18 4.49 13.77 6.29 14.13C5.96 14.22 5.61 14.27 5.25 14.27C5 14.27 4.75 14.25 4.51 14.2C5.01 15.76 6.46 16.9 8.18 16.93C6.84 17.98 5.14 18.61 3.3 18.61C2.98 18.61 2.67 18.59 2.36 18.55C4.1 19.67 6.17 20.32 8.39 20.32C15.61 20.32 19.56 14.34 19.56 9.15C19.56 8.98 19.56 8.81 19.55 8.64C20.32 8.09 20.98 7.39 21.5 6.6Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.1 6H16.77V3.14C16.48 3.1 15.48 3.01 14.32 3.01C11.9 3.01 10.24 4.49 10.24 7.2V9.6H7.5V12.8H10.24V21H13.5Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <circle cx="12" cy="12" r="3.8" />
          <circle cx="17.3" cy="6.7" r="1" className="fill-current stroke-none" />
        </svg>
      );
  }
}

export default function FooterBottomBar({ copyright, socials = [] }) {
  return (
    <div className="mt-12 flex flex-col items-start justify-between gap-5 pt-6 sm:flex-row sm:items-center">
      <p className="text-xs text-stone-700">{copyright}</p>

      <div className="flex items-center gap-2.5">
        {socials.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-[#231912] transition hover:border-[#F5A623] hover:bg-[#F5A623]"
          >
            <SocialSvg id={item.id} />
          </a>
        ))}
      </div>
    </div>
  );
}