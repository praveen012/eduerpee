// English (source of truth) SEO title/description per static page. Detail
// pages (solutions/:slug, services/:slug, blog/:slug) already get their
// title/description from useLocalizedContent / useLocalizedBlogPost, so they
// are not listed here. See seoTranslations.ts for the per-language overlay,
// applied by useLocalizedSeo.ts — same overlay pattern as content.ts /
// contentTranslations.ts.
export interface SeoEntry {
  title: string;
  description: string;
}

export const seoBase = {
  home: {
    title: "AI Development, Azure Cloud & IT Staff Augmentation",
    description:
      "EduErpee Technology Private Limited, headquartered in Azamgarh (Purvanchal, Uttar Pradesh), delivers AI development, Microsoft Azure cloud solutions, custom ERP systems and IT staff augmentation for schools, healthcare, retail and enterprise businesses across India, USA and the EU.",
  },
  about: {
    title: "About Us",
    description:
      "EduErpee Technology Private Limited — a decade-old IT partner delivering ERP, software, cloud and AI solutions for 100+ businesses across USA, EU and India.",
  },
  solutions: {
    title: "ERP & Software Solutions",
    description:
      "Ready-to-deploy software from EduErpee: school, institute, HRMS, CMS, inventory, library, transport, pathology lab, hospital & clinic systems, plus custom ERP/CRM.",
  },
  services: {
    title: "IT Services",
    description:
      "EduErpee Technology: web & mobile development, UI/UX, AI development with Claude & OpenAI, cloud & DevOps (Azure), digital marketing and IT consulting.",
  },
  industries: {
    title: "Industries We Serve",
    description:
      "EduErpee builds technology for education, healthcare, retail, manufacturing, real estate, logistics and more.",
  },
  technologies: {
    title: "Technology Stack",
    description: "The frontend, backend, database, cloud and AI technologies EduErpee Technology builds with.",
  },
  team: {
    title: "Our Team",
    description: "Meet the leadership team at EduErpee Technology Private Limited.",
  },
  careers: {
    title: "Careers",
    description: "Careers at EduErpee Technology Private Limited.",
  },
  contact: {
    title: "Contact Us",
    description:
      "Get in touch with EduErpee Technology Private Limited — book a free demo or request a consultation. We respond within 24 hours.",
  },
  caseStudies: {
    title: "Case Studies & Client Success Stories",
    description:
      "Real results from EduErpee clients across e-commerce, real estate, wholesale, interior design and education.",
  },
  locations: {
    title: "Areas We Serve: Purvanchal, Delhi NCR & International Clients",
    description:
      "EduErpee Technology serves Azamgarh, Varanasi, Gorakhpur, Lucknow, Jaunpur, Mau and Delhi NCR with on-site support, plus remote delivery for clients across the USA, EU, UAE and the Gulf.",
  },
  blog: {
    title: "Blog",
    description: "Insights on ERP, AI, cloud, cybersecurity and digital transformation from EduErpee Technology.",
  },
  notFound: {
    title: "Page Not Found",
    description: "The page you're looking for doesn't exist.",
  },
} satisfies Record<string, SeoEntry>;

export type SeoPageKey = keyof typeof seoBase;

/** English template suffix for legal-page SEO descriptions (LegalPage.tsx). */
export const legalSuffixBase = "for EduErpee Technology Private Limited.";
