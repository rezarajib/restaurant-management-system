import { useState } from "react";
import { useFooterData } from "../../hooks/useFooterData";
import FooterNewsletter from "./components/FooterNewsletter";
import FooterBrandColumn from "./components/FooterBrandColumn";
import FooterLinkColumns from "./components/FooterLinkColumns";
import FooterBottomBar from "./components/FooterBottomBar";

export default function FooterSection() {
  const { data, isLoading, isError } = useFooterData();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#FAF6EE] pt-14 pb-10 text-[#231912] md:pt-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {isLoading && (
          <p className="py-10 text-center text-sm text-stone-500">
            Loading footer...
          </p>
        )}

        {isError && (
          <p className="py-10 text-center text-sm text-red-600">
            Could not load footer data.
          </p>
        )}

        {data && (
          <>
            <FooterNewsletter
              newsletter={data.newsletter}
              email={email}
              onEmailChange={(val) => {
                setEmail(val);
                if (submitted) setSubmitted(false);
              }}
              onSubmit={handleSubscribe}
              submitted={submitted}
            />

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <FooterBrandColumn brand={data.brand} />
              <FooterLinkColumns columns={data.columns} />
            </div>

            <FooterBottomBar
              copyright={data.copyright}
              socials={data.socials}
            />
          </>
        )}
      </div>
    </footer>
  );
}