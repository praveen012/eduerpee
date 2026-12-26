// Shared shape for "<service> in <city>" landing pages (hospital software, institute /
// coaching software, website development, custom ERP). Same honesty rules as
// schoolErpCityPages.ts: the only real office is Azamgarh, so every other place is
// "remote delivery, on-site visits on request"; no invented clients, statistics, prices
// or testimonials. Every page's context paragraphs and FAQs are written for that place
// (not one template with the city name swapped) to avoid doorway-page patterns.

export type ServiceKey = "hospital" | "institute" | "website" | "erp" | "pharmacy";

export interface ServiceCityFaq {
  question: string;
  answer: string;
}

export interface ServiceCityCopy {
  cityName: string;
  seoTitle: string;
  seoDescription: string;
  heroDescription: string;
  context: string[];
  faqs: ServiceCityFaq[];
}

export interface ServiceCityPage {
  service: ServiceKey;
  slug: string;
  isHq: boolean;
  en: ServiceCityCopy;
  /** Optional: pages without a Hindi version are English-only. */
  hi?: ServiceCityCopy;
}

export interface ServiceCityConfig {
  /** URL segment, e.g. "hospital-management-software" -> /en/hospital-management-software/mau */
  path: string;
  /** Where "see the full product" links go (without language prefix). */
  productHref: string;
  schemaType: "SoftwareApplication" | "Service";
  en: {
    schemaName: string;
    eyebrowHq: string;
    eyebrowServing: string;
    featuresEyebrow: string;
    featuresHeading: string;
    features: string[];
    productLink: string;
    cta: string;
    faqHeading: (city: string) => string;
    footerLabel: (city: string) => string;
    groupLabel: string;
  };
  hi?: {
    eyebrowHq: string;
    eyebrowServing: string;
    featuresEyebrow: string;
    featuresHeading: string;
    features: string[];
    productLink: string;
    cta: string;
    faqHeading: (city: string) => string;
    footerLabel: (city: string) => string;
    groupLabel: string;
  };
}
