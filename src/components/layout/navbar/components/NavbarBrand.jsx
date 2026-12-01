import { Link } from "react-router-dom";

export default function NavbarBrand({ brand, logo = "/images/miro.png" }) {
  const brandName =
    typeof brand === "string" ? brand : brand?.name || "Miro";
  const logoSrc =
    (typeof brand === "object" && brand?.logo) || logo || "/images/miro.png";
  const altText =
    (typeof brand === "object" && brand?.alt) || brandName || "Miro";

  return (
    <Link to="/" className="inline-flex shrink-0 items-center">
      {logoSrc ? (
        <img
          src={logoSrc}
          alt={altText}
          className="h-8 w-auto object-contain sm:h-9"
        />
      ) : (
        <span className="font-serif text-3xl italic font-bold text-[#231912]">
          {brandName}
        </span>
      )}
    </Link>
  );
}