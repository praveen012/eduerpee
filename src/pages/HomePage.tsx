import { SEO } from "@/components/common/SEO";
import { ORG_SAME_AS } from "@/data/orgProfiles";
import { contactInfo } from "@/data/content";
import { useLocalizedSeo } from "@/data/useLocalizedSeo";
import { Hero } from "@/components/sections/Hero";
import { ClientShowcase3D } from "@/components/sections/ClientShowcase3D";
import { About } from "@/components/sections/About";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { PurvanchalSection } from "@/components/sections/PurvanchalSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { GlobalPresenceSection } from "@/components/sections/GlobalPresenceSection";
import { FooterCTA } from "@/components/sections/FooterCTA";

export default function HomePage() {
  const seo = useLocalizedSeo("home");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "EduErpee Technology Private Limited",
    url: "https://www.eduerpee.com",
    logo: "https://www.eduerpee.com/logo.png",
    email: "support@eduerpee.com",
    telephone: "+91-91980-42867",
    priceRange: contactInfo.priceRange,
    // Primary/registered address is the Azamgarh HQ — the strongest single-location signal for
    // Purvanchal local search. Greater Noida is represented as a `department` branch (schema.org
    // allows an Organization to list branch locations this way) rather than a second top-level
    // address, which search engines can otherwise read as an ambiguous multi-location entity.
    address: {
      "@type": "PostalAddress",
      streetAddress: "519/216A, KATRA, Mubarak Pur",
      addressLocality: "Azamgarh",
      addressRegion: "Uttar Pradesh",
      postalCode: "276404",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: contactInfo.offices[0].geo.lat,
      longitude: contactInfo.offices[0].geo.lng,
    },
    department: [
      {
        "@type": "ProfessionalService",
        name: "EduErpee Technology – Greater Noida Branch",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Lower Ground Floor, Near Shiva Smart City-2, Talabpur Dadri",
          addressLocality: "Greater Noida",
          addressRegion: "Uttar Pradesh",
          postalCode: "203207",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: contactInfo.offices[1].geo.lat,
          longitude: contactInfo.offices[1].geo.lng,
        },
        areaServed: ["Delhi NCR", "Greater Noida"],
      },
      {
        "@type": "ProfessionalService",
        name: "EduErpee Technology – Mau Office",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Shankar Tiraha, Near Yuva Collection, Muhammadabad Gohna Market",
          addressLocality: "Mau",
          addressRegion: "Uttar Pradesh",
          postalCode: "276403",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: contactInfo.offices[2].geo.lat,
          longitude: contactInfo.offices[2].geo.lng,
        },
        areaServed: ["Mau", "Purvanchal"],
      },
    ],
    // On-site support near Azamgarh/Greater Noida; remote delivery for every other area listed —
    // see src/data/locations.ts and the Locations page (/locations) for the honest breakdown.
    areaServed: [
      "Azamgarh",
      "Purvanchal",
      "Varanasi",
      "Gorakhpur",
      "Lucknow",
      "Jaunpur",
      "Mau",
      "Delhi NCR",
      "United States",
      "European Union",
      "United Arab Emirates",
      "Gulf Cooperation Council (GCC)",
    ],
    sameAs: ORG_SAME_AS,
  };

  return (
    <>
      <SEO title={seo.title} description={seo.description} path="/" jsonLd={jsonLd} />
      <Hero />
      <ClientShowcase3D />
      <About />
      <SolutionsSection />
      <PurvanchalSection />
      <ServicesSection />
      <TechStackSection />
      <IndustriesSection />
      <WhyUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <TeamSection />
      <GlobalPresenceSection />
      <FooterCTA />
    </>
  );
}
