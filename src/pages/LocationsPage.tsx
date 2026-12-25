import { MapPin, CheckCircle2 } from "lucide-react";
import { ORG_LOGO, ORG_SAME_AS } from "@/data/orgProfiles";
import { Link } from "react-router-dom";
import { SEO } from "@/components/common/SEO";
import { cityPages } from "@/data/cityPages";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { contactInfo } from "@/data/content";
import {
  purvanchalGroup,
  delhiNcrGroup,
  internationalMarkets,
  internationalSchemaAreaServed,
  locationFaqs,
  type ServiceAreaGroup,
} from "@/data/locations";
import { useLocalizedSeo } from "@/data/useLocalizedSeo";

const SITE_URL = "https://www.eduerpee.com";

function officeLocalBusinessJsonLd(
  group: ServiceAreaGroup,
  office: { address: string; geo?: { lat: number; lng: number } },
) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/en/locations#${group.id}`,
    name: `EduErpee Technology – ${group.heading}`,
    url: `${SITE_URL}/en/locations`,
    image: `${SITE_URL}/logo.png`,
    logo: ORG_LOGO,
    sameAs: ORG_SAME_AS,
    telephone: contactInfo.phone,
    email: contactInfo.email,
    priceRange: contactInfo.priceRange,
    address: { "@type": "PostalAddress", streetAddress: office.address, addressCountry: "IN" },
    ...(office.geo && {
      geo: { "@type": "GeoCoordinates", latitude: office.geo.lat, longitude: office.geo.lng },
    }),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: contactInfo.openingHours.days,
      opens: contactInfo.openingHours.opens,
      closes: contactInfo.openingHours.closes,
    },
    areaServed: group.schemaAreaServed,
  };
}

function RegionGroup({ group }: { group: ServiceAreaGroup }) {
  const { lang } = useI18n();
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900 dark:text-mist-100">
        {group.heading}
      </h2>
      <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-ink-500 dark:text-mist-200/70">
        {group.intro}
      </p>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {group.cities.map((city) => {
          const cityPage = cityPages.find((c) => c.cityName === city.name);
          const content = (
            <>
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-brand-orange" />
              <div>
                <p className="text-[13.5px] font-semibold text-ink-800 dark:text-mist-100">{city.name}</p>
                <p className="mt-0.5 text-[12.5px] leading-snug text-ink-500 dark:text-mist-200/60">{city.note}</p>
              </div>
            </>
          );
          const className =
            "flex items-start gap-3 rounded-lg border border-ink-900/10 dark:border-white/10 bg-white/90 dark:bg-navy-900/90 backdrop-blur-sm px-4 py-3.5 transition-colors hover:border-brand-orange/40";
          return cityPage ? (
            <Link key={city.name} to={`/${lang}/locations/${cityPage.slug}`} className={className}>
              {content}
            </Link>
          ) : (
            <div key={city.name} className={className}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function LocationsPage() {
  const seo = useLocalizedSeo("locations");
  const azamgarhOffice = contactInfo.offices[0];
  const greaterNoidaOffice = contactInfo.offices[1];

  const jsonLd = [
    officeLocalBusinessJsonLd(purvanchalGroup, azamgarhOffice),
    officeLocalBusinessJsonLd(delhiNcrGroup, greaterNoidaOffice),
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "EduErpee Technology Private Limited",
      url: `${SITE_URL}/en/locations`,
      logo: ORG_LOGO,
      telephone: contactInfo.phone,
      sameAs: ORG_SAME_AS,
      areaServed: internationalSchemaAreaServed,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: locationFaqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path="/locations"
        jsonLd={jsonLd}
      />
      <PageHero
        eyebrow="Where We Work"
        title="Serving Purvanchal, Delhi NCR & Clients Worldwide"
        description="On-site support near our Azamgarh, Mau and Greater Noida offices, remote delivery everywhere else — including international clients."
      />

      <section className="py-16 sm:py-24">
        <Container className="space-y-16">
          <RegionGroup group={purvanchalGroup} />

          <div className="overflow-hidden rounded-lg border border-ink-900/10 dark:border-white/10">
            <iframe
              title="EduErpee Technology — Azamgarh office location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(azamgarhOffice.address)}&output=embed`}
              width="100%"
              height="320"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <RegionGroup group={delhiNcrGroup} />

          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900 dark:text-mist-100">
              International: USA, EU, UAE &amp; the Gulf
            </h2>
            <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-ink-500 dark:text-mist-200/70">
              EduErpee delivers AI, ERP, web/mobile and staff-augmentation projects remotely for clients
              outside India. There's no physical office in these regions today — delivery is remote-first,
              with overlapping working hours and English-speaking project teams.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {internationalMarkets.map((m) => (
                <div
                  key={m.name}
                  className="flex items-start gap-3 rounded-lg border border-ink-900/10 dark:border-white/10 bg-white/90 dark:bg-navy-900/90 backdrop-blur-sm px-4 py-3.5"
                >
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-brand-orange" />
                  <div>
                    <p className="text-[13.5px] font-semibold text-ink-800 dark:text-mist-100">{m.name}</p>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-ink-500 dark:text-mist-200/60">{m.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-mist-100/60 dark:bg-navy-900/30">
        <Container>
          <SectionHeader eyebrow="FAQ" heading="Office locations, answered honestly" align="center" />
          <div className="mx-auto mt-10 max-w-2xl space-y-5">
            {locationFaqs.map((f) => (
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
        </Container>
      </section>

      <FooterCTA />
    </>
  );
}
