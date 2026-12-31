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
      "EduErpee Technology, based in Azamgarh (UP): AI development, Azure cloud, custom ERP and IT staff augmentation for schools, healthcare, retail and enterprises.",
  },
  about: {
    title: "About Us",
    description:
      "EduErpee Technology Private Limited — an IT company based in Azamgarh, India, delivering ERP, software, cloud and AI solutions for schools, healthcare, retail and enterprises.",
  },
  solutions: {
    title: "ERP & Software Solutions",
    description:
      "Ready-to-use software from EduErpee: school, institute, HRMS, CMS, inventory, library, transport, pathology lab, hospital and clinic, plus custom ERP/CRM.",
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
    title: "Careers in Azamgarh, Uttar Pradesh",
    description: "Open roles at EduErpee Technology in Azamgarh: Business Development Manager and Sales Executive, each with 2+ years of experience.",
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
      "EduErpee serves Azamgarh, Varanasi, Gorakhpur, Lucknow, Jaunpur, Mau and Delhi NCR on-site, with remote delivery for clients in the USA, EU, UAE and Gulf.",
  },
  blog: {
    title: "Blog: ERP, AI and Cloud Guides",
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
