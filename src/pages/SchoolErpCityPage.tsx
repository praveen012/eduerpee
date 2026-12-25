import { useParams, Navigate, Link } from "react-router-dom";
import { ORG_LOGO, ORG_SAME_AS } from "@/data/orgProfiles";
import { CheckCircle2, MapPin } from "lucide-react";
import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CTAButton } from "@/components/common/CTAButton";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { contactInfo } from "@/data/content";
import { schoolErpCityPages, schoolErpFeatures } from "@/data/schoolErpCityPages";
import { cityPages } from "@/data/cityPages";
import { useI18n } from "@/i18n/I18nProvider";

const SITE_URL = "https://www.eduerpee.com";

export default function SchoolErpCityPage() {
  const { citySlug } = useParams();
  const { lang } = useI18n();
  const page = schoolErpCityPages.find((c) => c.slug === citySlug);

  if (!page) return <Navigate to={`/${lang}/404`} replace />;

  // Hindi overlay, English for every other language (same fallback as the city pages).
  const copy = lang === "hi" ? page.hi : page.en;
  const hq = contactInfo.offices[0];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/en/school-erp-software/${page.slug}#software`,
      name: "EduErpee School Management ERP",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android",
      description: page.en.seoDescription,
      url: `${SITE_URL}/en/school-erp-software/${page.slug}`,
      provider: {
        "@type": "ProfessionalService",
        name: "EduErpee Technology Private Limited",
        url: `${SITE_URL}/en`,
        logo: ORG_LOGO,
        sameAs: ORG_SAME_AS,
        telephone: contactInfo.phone,
        address: { "@type": "PostalAddress", streetAddress: hq.address, addressCountry: "IN" },
        geo: { "@type": "GeoCoordinates", latitude: hq.geo.lat, longitude: hq.geo.lng },
      },
      areaServed: [page.en.cityName, "Purvanchal", "Uttar Pradesh"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      <SEO
        title={copy.seoTitle}
        description={copy.seoDescription}
        path={`/school-erp-software/${page.slug}`}
        localizedIn={["en", "hi"]}
        jsonLd={jsonLd}
      />
      <PageHero
        eyebrow={page.isHq ? "Headquarters" : "Serving"}
        title={copy.seoTitle}
        description={copy.heroDescription}
      />

      <section className="py-16 sm:py-24">
        <Container className="space-y-6 max-w-3xl">
          {copy.schoolContext.map((para, i) => (
            <p key={i} className="text-[14.5px] leading-relaxed text-ink-500 dark:text-mist-200/70">
              {para}
            </p>
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-mist-100/60 dark:bg-navy-900/30">
        <Container>
          <SectionHeader eyebrow="What's included" heading="One system for the whole school" align="center" />
          <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
            {schoolErpFeatures.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2.5 rounded-lg border border-ink-900/10 dark:border-white/10 bg-white/90 dark:bg-navy-900/90 px-4 py-3"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-brand-orange" />
                <span className="text-[13.5px] text-ink-700 dark:text-mist-100">{f}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-[13px]">
            <Link to={`/${lang}/solutions/school-erp`} className="text-brand-orange hover:underline">
              See the full School Management ERP →
            </Link>
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeader eyebrow="FAQ" heading={`${copy.cityName}, answered honestly`} align="center" />
          <div className="mx-auto mt-10 max-w-2xl space-y-5">
            {copy.faqs.map((f) => (
              <div
                key={f.question}
                className="rounded-lg border border-ink-900/10 dark:border-white/10 bg-white/90 dark:bg-navy-900/90 p-5"
              >
                <p className="text-[14px] font-semibold text-ink-800 dark:text-mist-100">{f.question}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500 dark:text-mist-200/70">
                  {f.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-2xl flex flex-col items-center gap-4 text-center">
            <p className="flex items-center gap-2 text-[13px] text-ink-500 dark:text-mist-200/60">
              <MapPin className="h-4 w-4 text-brand-orange" />
              Nearest office: Azamgarh HQ, Uttar Pradesh
            </p>
            <CTAButton href={`/${lang}/contact`}>Book a School Demo</CTAButton>
            <Link
              to={`/${lang}/blog/how-to-choose-school-erp-azamgarh`}
              className="text-[13px] font-medium text-brand-orange hover:underline"
            >
              {lang === "hi"
                ? "स्कूल ERP चुनने से पहले: पूर्वांचल के स्कूलों के लिए चेकलिस्ट"
                : "Before you buy: a school ERP checklist for Purvanchal schools"}
            </Link>
            {cityPages.some((c) => c.slug === page.slug) && (
              <Link
                to={`/${lang}/locations/${page.slug}`}
                className="text-[12.5px] text-ink-500 dark:text-mist-200/60 hover:text-brand-orange"
              >
                ← All EduErpee services in {copy.cityName}
              </Link>
            )}
          </div>
        </Container>
      </section>

      <FooterCTA />
    </>
  );
}
