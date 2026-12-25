import { useParams, Navigate, Link } from "react-router-dom";
import { ORG_LOGO, ORG_SAME_AS } from "@/data/orgProfiles";
import { CheckCircle2, MapPin } from "lucide-react";
import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CTAButton } from "@/components/common/CTAButton";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { Icon } from "@/utils/icon";
import { services, contactInfo } from "@/data/content";
import { schoolErpCityPages } from "@/data/schoolErpCityPages";
import { useLocalizedCityPage } from "@/data/useLocalizedCityPage";
import { useI18n } from "@/i18n/I18nProvider";

const SITE_URL = "https://www.eduerpee.com";

export default function CityLandingPage() {
  const { citySlug } = useParams();
  const { lang } = useI18n();
  const city = useLocalizedCityPage(citySlug);

  if (!city) return <Navigate to={`/${lang}/404`} replace />;

  const azamgarhOffice = contactInfo.offices[0];
  const cityServices = city.relevantServices
    .map((title) => services.find((s) => s.title === title))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/en/locations/${city.slug}#business`,
      name: `EduErpee Technology – Serving ${city.cityName}`,
      url: `${SITE_URL}/en/locations/${city.slug}`,
      image: `${SITE_URL}/logo.png`,
      logo: ORG_LOGO,
      sameAs: ORG_SAME_AS,
      telephone: contactInfo.phone,
      email: contactInfo.email,
      priceRange: contactInfo.priceRange,
      address: {
        "@type": "PostalAddress",
        streetAddress: azamgarhOffice.address,
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: azamgarhOffice.geo.lat,
        longitude: azamgarhOffice.geo.lng,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: contactInfo.openingHours.days,
        opens: contactInfo.openingHours.opens,
        closes: contactInfo.openingHours.closes,
      },
      areaServed: [city.cityName, "Purvanchal", "Uttar Pradesh"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: city.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      <SEO
        title={city.seoTitle}
        description={city.seoDescription}
        path={`/locations/${city.slug}`}
        localizedIn={["en", "hi"]}
        jsonLd={jsonLd}
      />
      <PageHero
        eyebrow={city.isHq ? "Headquarters" : "Serving"}
        title={`EduErpee Technology in ${city.cityName}`}
        description={city.heroDescription}
      />

      <section className="py-16 sm:py-24">
        <Container className="space-y-6 max-w-3xl">
          {city.localContext.map((para, i) => (
            <p key={i} className="text-[14.5px] leading-relaxed text-ink-500 dark:text-mist-200/70">
              {para}
            </p>
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-mist-100/60 dark:bg-navy-900/30">
        <Container>
          <SectionHeader
            eyebrow="Services"
            heading={`Most-requested services in ${city.cityName}`}
            align="center"
          />
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
            {cityServices.map((s) => (
              <Link
                key={s.id}
                to={`/${lang}${s.href}`}
                className="group rounded-lg border border-ink-900/10 dark:border-white/10 bg-white/90 dark:bg-navy-900/90 backdrop-blur-sm p-5 transition-colors hover:border-brand-orange/40"
              >
                <Icon name={s.icon} className="h-5 w-5 text-brand-orange" />
                <p className="mt-3 text-[14px] font-semibold text-ink-800 dark:text-mist-100">{s.title}</p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-ink-500 dark:text-mist-200/60">
                  {s.description}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeader eyebrow="FAQ" heading={`${city.cityName}, answered honestly`} align="center" />
          <div className="mx-auto mt-10 max-w-2xl space-y-5">
            {city.faqs.map((f) => (
              <div
                key={f.question}
                className="rounded-lg border border-ink-900/10 dark:border-white/10 bg-white/90 dark:bg-navy-900/90 p-5"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-brand-orange" />
                  <p className="text-[14px] font-semibold text-ink-800 dark:text-mist-100">{f.question}</p>
                </div>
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
            {schoolErpCityPages.some((c) => c.slug === city.slug) && (
              <Link
                to={`/${lang}/school-erp-software/${city.slug}`}
                className="text-[13px] font-medium text-brand-orange hover:underline"
              >
                School ERP Software in {city.cityName} →
              </Link>
            )}
            <CTAButton href={`/${lang}/contact`}>Talk to the Team</CTAButton>
            <Link
              to={`/${lang}/locations`}
              className="text-[12.5px] text-ink-500 dark:text-mist-200/60 hover:text-brand-orange"
            >
              ← See all locations EduErpee serves
            </Link>
          </div>
        </Container>
      </section>

      <FooterCTA />
    </>
  );
}
