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
import { cityPages } from "@/data/cityPages";
import { findServiceCityPage, serviceCityConfig, serviceCityPages } from "@/data/serviceCityPages";
import type { ServiceKey } from "@/data/serviceCityTypes";
import { useI18n } from "@/i18n/I18nProvider";

const SITE_URL = "https://www.eduerpee.com";

export default function ServiceCityPage({ service }: { service: ServiceKey }) {
  const { citySlug } = useParams();
  const { lang } = useI18n();
  const page = findServiceCityPage(service, citySlug);
  if (!page) return <Navigate to={`/${lang}/404`} replace />;

  const cfg = serviceCityConfig[service];
  const isHi = lang === "hi" && !!page.hi && !!cfg.hi;
  const copy = isHi && page.hi ? page.hi : page.en;
  const labels = isHi && cfg.hi ? cfg.hi : cfg.en;
  const hq = contactInfo.offices[0];
  const url = `${SITE_URL}/en/${cfg.path}/${page.slug}`;

  const provider = {
    "@type": "ProfessionalService",
    name: "EduErpee Technology Private Limited",
    url: `${SITE_URL}/en`,
    logo: ORG_LOGO,
    sameAs: ORG_SAME_AS,
    telephone: contactInfo.phone,
    address: { "@type": "PostalAddress", streetAddress: hq.address, addressCountry: "IN" },
    geo: { "@type": "GeoCoordinates", latitude: hq.geo.lat, longitude: hq.geo.lng },
  };

  const main =
    cfg.schemaType === "SoftwareApplication"
      ? {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "@id": `${url}#software`,
          name: cfg.en.schemaName,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: page.en.seoDescription,
          url,
          provider,
          areaServed: [page.en.cityName, "Purvanchal", "Uttar Pradesh"],
        }
      : {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: cfg.en.schemaName,
          description: page.en.seoDescription,
          url,
          provider,
          areaServed: [page.en.cityName, "Purvanchal", "Uttar Pradesh"],
        };

  const jsonLd = [
    main,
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

  // Sibling pages for the same place (other services) — real internal links, not boilerplate.
  const siblings = serviceCityPages.filter((p) => p.slug === page.slug && p.service !== service);
  const hasCityHub = cityPages.some((c) => c.slug === page.slug);

  return (
    <>
      <SEO
        title={copy.seoTitle}
        description={copy.seoDescription}
        path={`/${cfg.path}/${page.slug}`}
        localizedIn={page.hi ? ["en", "hi"] : ["en"]}
        jsonLd={jsonLd}
      />
      <PageHero
        eyebrow={page.isHq ? labels.eyebrowHq : labels.eyebrowServing}
        title={copy.seoTitle}
        description={copy.heroDescription}
      />

      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl space-y-6">
          {copy.context.map((para, i) => (
            <p key={i} className="text-[14.5px] leading-relaxed text-ink-500">
              {para}
            </p>
          ))}
          {service === "pharmacy" && (
            <div className="mt-5 rounded-lg border-l-4 border-brand-orange bg-brand-orange/5 px-4 py-3">
              <p className="text-[12.5px] font-semibold text-brand-orange">Please verify with UP FSDA (UPFSDA)</p>
              <p className="mt-1 text-[13.5px] italic leading-relaxed text-ink-700 dark:text-mist-200/80">
                Ask your drug licensing office which category your licence falls in and what exactly it has to show.
              </p>
            </div>
          )}
        </Container>
      </section>

      <section className="bg-mist-100/60 py-16 sm:py-24">
        <Container>
          <SectionHeader eyebrow={labels.featuresEyebrow} heading={labels.featuresHeading} align="center" />
          <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
            {labels.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 rounded-lg border border-ink-900/10 bg-white/90 px-4 py-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span className="text-[13.5px] text-ink-700">{f}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-[13px]">
            <Link to={`/${lang}${cfg.productHref}`} className="text-brand-orange hover:underline">
              {labels.productLink}
            </Link>
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeader eyebrow="FAQ" heading={labels.faqHeading(copy.cityName)} align="center" />
          <div className="mx-auto mt-10 max-w-2xl space-y-5">
            {copy.faqs.map((f) => (
              <div key={f.question} className="rounded-lg border border-ink-900/10 bg-white/90 p-5">
                <p className="text-[14px] font-semibold text-ink-800">{f.question}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500">{f.answer}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-4 text-center">
            <p className="flex items-center gap-2 text-[13px] text-ink-500">
              <MapPin className="h-4 w-4 text-brand-orange" />
              {isHi ? "निकटतम ऑफिस: आज़मगढ़ मुख्यालय, उत्तर प्रदेश" : "Nearest office: Azamgarh HQ, Uttar Pradesh"}
            </p>
            <CTAButton href={`/${lang}/contact`}>{labels.cta}</CTAButton>
            {siblings.length > 0 && (
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-[12.5px]">
                {siblings.map((s) => (
                  <li key={s.service}>
                    <Link
                      to={`/${lang}/${serviceCityConfig[s.service].path}/${s.slug}`}
                      className="inline-block py-1 text-ink-500 hover:text-brand-orange"
                    >
                      {(isHi && s.hi && serviceCityConfig[s.service].hi
                        ? serviceCityConfig[s.service].hi!
                        : serviceCityConfig[s.service].en
                      ).footerLabel(isHi && s.hi ? s.hi.cityName : s.en.cityName)}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {hasCityHub && (
              <Link to={`/${lang}/locations/${page.slug}`} className="text-[12.5px] text-ink-500 hover:text-brand-orange">
                {isHi ? `← ${copy.cityName} में EduErpee की सभी सेवाएं` : `← All EduErpee services in ${copy.cityName}`}
              </Link>
            )}
          </div>
        </Container>
      </section>

      <FooterCTA />
    </>
  );
}
