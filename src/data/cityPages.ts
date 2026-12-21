// Dedicated per-city local-SEO landing pages for Purvanchal (src/pages/CityLandingPage.tsx,
// route /locations/:citySlug). Honesty rule, same as locations.ts: EduErpee's only real
// physical office in this region is the Azamgarh HQ. Every page here must say "serves
// remotely from Azamgarh" / "on-site visits on request" for every city except Azamgarh —
// never imply a local office, local team or named local clients that don't exist. Each
// entry's `localContext` and `faqs` are written to be genuinely different per city
// (different local industries, different FAQ angles) rather than one template with the
// city name swapped in, per the "doorway page" risk flagged in local SEO guidance.

export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityPage {
  slug: string;
  cityName: string;
  isHq: boolean;
  seoTitle: string;
  seoDescription: string;
  heroDescription: string;
  /** 2-4 short paragraphs of unique, honest local-economy context for this city. */
  localContext: string[];
  /** Service names (must match `services` in content.ts by title) most relevant to this city's business mix. */
  relevantServices: string[];
  faqs: CityFaq[];
}

export const cityPages: CityPage[] = [
  {
    slug: "azamgarh",
    cityName: "Azamgarh",
    isHq: true,
    seoTitle: "IT Services, ERP & AI Development in Azamgarh",
    seoDescription:
      "EduErpee Technology Private Limited is headquartered in Azamgarh, Uttar Pradesh, delivering ERP software, custom development, AI solutions and IT staff augmentation on-site and remotely across Purvanchal.",
    heroDescription:
      "Our registered office and the base for everything EduErpee does across Purvanchal — on-site visits, demos and support are easiest to arrange right here in Azamgarh.",
    localContext: [
      "Azamgarh is home to a growing mix of private schools, coaching institutes, clinics, retail chains and trading businesses that have mostly run on registers, spreadsheets and WhatsApp groups — not dedicated software. That's the gap EduErpee's school/institute ERP, clinic management and retail billing systems are built to close, with a local team that can actually walk in and set things up.",
      "Because the Azamgarh office is EduErpee's registered HQ, this is the one city where \"on-site support\" means same-day, not a scheduled visit from out of town: installation, staff training and ongoing support all happen in person by default, with remote support as the fallback rather than the norm.",
    ],
    relevantServices: ["Custom & Cloud ERP", "School Management ERP", "Software & IT Consulting"],
    faqs: [
      {
        question: "Is EduErpee's office actually in Azamgarh, or just a registered address?",
        answer:
          "It's a working office — 519/216A, KATRA, Mubarak Pur, Azamgarh – Sadar, Uttar Pradesh – 276404 — where the team is based day to day, not just a mailing address.",
      },
      {
        question: "Can someone visit the office before signing up?",
        answer:
          "Yes. Call or email ahead to schedule a time, and the team can walk through a live demo of the relevant software in person.",
      },
    ],
  },
  {
    slug: "varanasi",
    cityName: "Varanasi",
    isHq: false,
    seoTitle: "ERP Software & IT Services for Varanasi Businesses",
    seoDescription:
      "EduErpee Technology supports schools, clinics, retailers and export/handicraft businesses in Varanasi with ERP software, custom development and IT support — delivered remotely from Azamgarh, with on-site visits on request.",
    heroDescription:
      "Remote delivery for Varanasi businesses, with on-site visits from the Azamgarh team available on request — no local office yet, but the same setup, training and support either way.",
    localContext: [
      "Varanasi's business mix is unusually varied for a city this size: religious-tourism-driven hospitality and retail, a large handicrafts and saree-export trade, a fast-growing cluster of private schools and colleges, and a Smart City push that's pulling more local businesses toward digital record-keeping. Export and hospitality businesses in particular tend to outgrow spreadsheet-based inventory and booking tracking quickly.",
      "For schools and coaching institutes specifically, EduErpee's institute-management ERP (admissions, fees, attendance, exam results) is usually the first software a Varanasi institution adopts, often replacing a mix of Excel sheets and a local developer's one-off script.",
    ],
    relevantServices: ["Custom & Cloud ERP", "Website Design & Development", "IT Staff Augmentation"],
    faqs: [
      {
        question: "Does EduErpee have a physical office in Varanasi?",
        answer:
          "Not yet. The nearest office is the Azamgarh HQ, and Varanasi is supported remotely with on-site visits available on request.",
      },
      {
        question: "Can EduErpee handle export/inventory tracking for a handicrafts or saree business?",
        answer:
          "Yes — custom ERP/inventory modules can be built around export documentation, stock-by-design/SKU tracking and multi-location inventory, scoped to how the business actually works rather than a generic retail template.",
      },
    ],
  },
  {
    slug: "gorakhpur",
    cityName: "Gorakhpur",
    isHq: false,
    seoTitle: "ERP Software & IT Services for Gorakhpur Businesses",
    seoDescription:
      "EduErpee Technology supports schools, hospitals, retailers and growing SMEs in Gorakhpur with ERP software, custom development and IT staff augmentation — delivered remotely from Azamgarh, with on-site visits on request.",
    heroDescription:
      "Remote delivery for Gorakhpur businesses, with on-site visits from the Azamgarh team available on request — no local office yet, but the same setup, training and support either way.",
    localContext: [
      "Gorakhpur has grown fast as an eastern UP hub — AIIMS Gorakhpur and a cluster of private hospitals and diagnostic centres have raised demand for proper clinic/hospital management software, while the Gorakhpur Industrial Development Authority (GIDA) area has brought in more SMEs that need basic ERP, billing and inventory systems rather than enterprise software built for much larger companies.",
      "It's also a major railway and transport junction, which means retail, logistics-adjacent and trading businesses here often need multi-branch billing and stock visibility more than anything else — a narrower, more practical ask than a full ERP rollout.",
    ],
    relevantServices: ["Doctor / Clinic Software", "Custom & Cloud ERP", "Software & IT Consulting"],
    faqs: [
      {
        question: "Does EduErpee have a physical office in Gorakhpur?",
        answer:
          "Not yet. The nearest office is the Azamgarh HQ, and Gorakhpur is supported remotely with on-site visits available on request.",
      },
      {
        question: "Can EduErpee build clinic or hospital management software for a Gorakhpur healthcare provider?",
        answer:
          "Yes — patient records, appointment scheduling, billing and pharmacy/inventory modules can be built or adapted to a clinic or small hospital's existing workflow.",
      },
    ],
  },
  {
    slug: "lucknow",
    cityName: "Lucknow",
    isHq: false,
    seoTitle: "ERP Software & IT Services for Lucknow Businesses",
    seoDescription:
      "EduErpee Technology supports schools, enterprises and growing businesses in Lucknow with ERP software, custom development, AI solutions and IT staff augmentation — delivered remotely from Azamgarh, with on-site visits on request.",
    heroDescription:
      "Remote delivery for Lucknow businesses, with on-site visits from the Azamgarh team available on request — no local office yet, but the same setup, training and support either way.",
    localContext: [
      "As Uttar Pradesh's capital, Lucknow has a denser, more competitive market for IT and software vendors than the rest of Purvanchal — more established IT firms, more enterprise and government-adjacent clients, and generally higher expectations around formal processes, SLAs and data security. EduErpee competes here mainly on being an affordable, responsive alternative to larger Lucknow-based or Delhi-based vendors for schools, clinics and mid-sized businesses that don't need (or want to pay for) a big-city enterprise contract.",
      "Private schools and professional training institutes are a particularly active segment in Lucknow, usually looking to replace a patchwork of admission forms, fee receipts and attendance registers with a single institute ERP.",
    ],
    relevantServices: ["Custom & Cloud ERP", "AI Development & Automation", "IT Staff Augmentation"],
    faqs: [
      {
        question: "Does EduErpee have a physical office in Lucknow?",
        answer:
          "Not yet. The nearest office is the Azamgarh HQ, and Lucknow is supported remotely with on-site visits available on request.",
      },
      {
        question: "Why choose EduErpee over a Lucknow-based IT company?",
        answer:
          "Mainly cost and responsiveness for small-to-mid-sized clients — direct access to the team that builds the software, transparent pricing, and no large-enterprise overhead baked into the price.",
      },
    ],
  },
  {
    slug: "jaunpur",
    cityName: "Jaunpur",
    isHq: false,
    seoTitle: "ERP Software & IT Services for Jaunpur Businesses",
    seoDescription:
      "EduErpee Technology supports schools, retailers and small businesses in Jaunpur with affordable ERP software, custom development and IT support — delivered remotely from Azamgarh, with on-site visits on request.",
    heroDescription:
      "Remote delivery for Jaunpur businesses, with on-site visits from the Azamgarh team available on request — no local office yet, but the same setup, training and support either way.",
    localContext: [
      "Jaunpur — historically known as \"Shiraz-e-Hind\" for its Sharqi-era architecture — is a smaller city than Varanasi or Gorakhpur, with a business landscape dominated by schools, retail and small trading firms rather than large enterprises. That also means less local IT competition, and most businesses here are still choosing between \"do nothing\" and a first piece of proper software, rather than switching between vendors.",
      "For a city this size, the practical starting point is almost always something narrow and specific — a school fee/attendance system, or a retail billing + inventory setup — rather than a full ERP rollout on day one.",
    ],
    relevantServices: ["School Management ERP", "Website Design & Development", "Software & IT Consulting"],
    faqs: [
      {
        question: "Does EduErpee have a physical office in Jaunpur?",
        answer:
          "Not yet. The nearest office is the Azamgarh HQ, and Jaunpur is supported remotely with on-site visits available on request.",
      },
      {
        question: "Is EduErpee's software affordable for a small Jaunpur school or shop, not just large institutions?",
        answer:
          "Yes — pricing and scope are set per project, and a single-module start (just fees, or just billing) is a normal, affordable starting point rather than requiring a full ERP rollout.",
      },
    ],
  },
  {
    slug: "mau",
    cityName: "Mau",
    isHq: false,
    seoTitle: "ERP Software & IT Services for Mau Businesses",
    seoDescription:
      "EduErpee Technology supports the powerloom/textile trade, schools and retailers in Mau with ERP software, inventory systems and IT support — delivered remotely from Azamgarh, with on-site visits on request.",
    heroDescription:
      "Remote delivery for Mau businesses, with on-site visits from the Azamgarh team available on request — no local office yet, but the same setup, training and support either way.",
    localContext: [
      "Mau is known for its large powerloom and textile weaving cluster — thousands of small and mid-sized units that have historically run production, yarn stock and order-book tracking on paper or basic registers. That's a very different software need from a typical retail or school client: order-to-delivery tracking, yarn/fabric inventory by lot, and job-work billing matter more here than a generic ERP template would cover.",
      "Alongside the textile trade, Mau also has the usual mix of schools and retail that the rest of Purvanchal has, so EduErpee's institute-ERP and retail billing systems apply here too — just alongside a textile-specific inventory/production tracking option that most other Purvanchal cities don't need as much.",
    ],
    relevantServices: ["Custom & Cloud ERP", "Inventory Management", "Software & IT Consulting"],
    faqs: [
      {
        question: "Does EduErpee have a physical office in Mau?",
        answer:
          "Not yet. The nearest office is the Azamgarh HQ, and Mau is supported remotely with on-site visits available on request.",
      },
      {
        question: "Can EduErpee build software for powerloom/textile production tracking, not just general ERP?",
        answer:
          "Yes — a custom module can be scoped around how a specific unit tracks yarn stock, job-work orders and production/delivery, rather than forcing a generic retail or manufacturing template onto a powerloom workflow.",
      },
    ],
  },
];
