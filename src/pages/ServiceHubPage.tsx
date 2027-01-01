import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { CTAButton } from "@/components/common/CTAButton";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { schoolErpCityPages } from "@/data/schoolErpCityPages";
import { serviceCityLinks, serviceFooterGroups } from "@/data/serviceCityLinks";
import { useI18n } from "@/i18n/I18nProvider";

export type HubKey = "school" | "hospital" | "institute" | "website" | "pharmacy";

// Index pages that list every city page of a service. The footer links here instead of
// listing every city, and each city link below is a plain crawlable <a>, so no city page
// loses its internal link. Copy is honest: Azamgarh (HQ) and Mau are offices, the rest is
// remote delivery with on-site visits on request.
const hubs: Record<
  HubKey,
  { path: string; title: string; titleHi?: string; description: string; intro: string; introHi?: string; productHref: string; productLabel: string; about?: string[] }
> = {
  school: {
    path: "school-erp-software",
    title: "School ERP Software in Purvanchal",
    titleHi: "पूर्वांचल में स्कूल ERP सॉफ्टवेयर",
    description:
      "School ERP software for schools across Purvanchal: fees, attendance, exams and parent communication. City pages for Azamgarh, Mau, Varanasi and more.",
    intro:
      "EduErpee builds school ERP for schools in eastern Uttar Pradesh. Pick your city to see how we work there. Azamgarh and Mau have our offices, and other cities are served remotely with on-site visits on request.",
    introHi:
      "EduErpee पूर्वी उत्तर प्रदेश के स्कूलों के लिए स्कूल ERP बनाता है। अपना शहर चुनें। आज़मगढ़ और मऊ में हमारे ऑफिस हैं, बाकी शहरों में रिमोट सेवा और ज़रूरत पर ऑन-साइट विज़िट।",
    productHref: "/solutions/school-erp",
    about: ["School ERP replaces registers and spreadsheets with one system. Office staff manage admissions, fee collection and receipts, teachers mark attendance and enter exam marks, and parents see the results and dues on a phone.", "Every school works differently, so we configure fee heads, classes, report cards and SMS or app notices to match yours. We train your office staff and stay available after launch.", "Our registered office is in Azamgarh and we also have an office in Mau. Schools in other cities are served remotely, with on-site visits on request.", "Before purchase you can ask for a demo with your own class and fee structure, so you see how the software will behave in your school."],
    productLabel: "See the full School ERP solution →",
  },
  hospital: {
    path: "hospital-management-software",
    title: "Hospital Management Software in Purvanchal",
    titleHi: "पूर्वांचल में हॉस्पिटल मैनेजमेंट सॉफ्टवेयर",
    description:
      "Hospital and clinic management software for Purvanchal: OPD, IPD, billing, pharmacy and lab. City pages for Mau, Azamgarh, Varanasi, Gorakhpur and more.",
    intro:
      "Hospital management software for hospitals, nursing homes and clinics in eastern Uttar Pradesh. Choose your city below. Azamgarh and Mau have our offices, and other cities are served remotely with visits on request.",
    introHi:
      "पूर्वी उत्तर प्रदेश के अस्पतालों, नर्सिंग होम और क्लिनिक के लिए हॉस्पिटल मैनेजमेंट सॉफ्टवेयर। अपना शहर चुनें। आज़मगढ़ और मऊ में हमारे ऑफिस हैं, बाकी शहरों में रिमोट सेवा।",
    productHref: "/solutions/hospital-management",
    about: ["Hospital management software brings registration, OPD, IPD, billing, pharmacy and laboratory records into one system, so patients are not asked the same questions at every counter.", "We set up the modules a hospital or clinic actually uses, keep access limited by role, and train front-desk, billing and nursing staff. Pricing depends on beds, users and modules, so please contact us for a quote.", "Our registered office is in Azamgarh and we also have an office in Mau. Other cities are served remotely, with on-site visits on request.", "Before purchase you can ask for a demo of the modules you care about, such as OPD billing or the pharmacy counter, so your team can judge how it fits your workflow."],
    productLabel: "See the full Hospital Management solution →",
  },
  institute: {
    path: "institute-management-software",
    title: "Coaching & Institute Management Software",
    titleHi: "कोचिंग व इंस्टीट्यूट मैनेजमेंट सॉफ्टवेयर",
    description:
      "Coaching and institute management software for Purvanchal: admissions, batches, fees and attendance. City pages for Azamgarh, Varanasi, Gorakhpur and Jaunpur.",
    intro:
      "Software for coaching centres and training institutes: admissions, batches, fees and attendance. Choose your city below. We work from Azamgarh and serve other cities remotely, with visits on request.",
    introHi:
      "कोचिंग सेंटर और ट्रेनिंग इंस्टीट्यूट के लिए सॉफ्टवेयर। अपना शहर चुनें। हम आज़मगढ़ से काम करते हैं और बाकी शहरों में रिमोट सेवा देते हैं।",
    productHref: "/solutions/institute-management",
    about: ["Coaching and training institutes need to track enquiries, admissions, batches, fees, attendance and test results. Institute management software keeps all of this in one place and shows the owner what is pending each day.", "We configure batches, fee instalments and reminders to match your institute and train your staff. Student and parent updates can be sent through the app or messages.", "We work from Azamgarh and serve other cities remotely, with on-site visits on request.", "Before purchase you can ask for a demo with your own batch and fee structure. We also help move existing student records from registers or spreadsheets into the system."],
    productLabel: "See the full Institute Management solution →",
  },
  website: {
    path: "website-development-company",
    title: "Website Development Company in Purvanchal",
    titleHi: "पूर्वांचल में वेबसाइट डेवलपमेंट कंपनी",
    description:
      "Website design and development for businesses across Purvanchal. City pages for Mau, Azamgarh, Varanasi, Gorakhpur, Ballia and more. EduErpee, Azamgarh.",
    intro:
      "Website design and development for businesses in eastern Uttar Pradesh. Choose your city below. Azamgarh and Mau have our offices, and other cities are served remotely with visits on request.",
    introHi:
      "पूर्वी उत्तर प्रदेश के बिज़नेस के लिए वेबसाइट डिज़ाइन और डेवलपमेंट। अपना शहर चुनें। आज़मगढ़ और मऊ में हमारे ऑफिस हैं, बाकी शहरों में रिमोट सेवा।",
    productHref: "/services/web-development",
    about: ["A business website should explain what you do, where you are and how to contact you, and it should open quickly on a phone. We design and develop company, service, school, hospital and pharmacy websites for businesses in eastern Uttar Pradesh.", "Each project includes mobile-friendly design, basic SEO set-up, contact forms and a handover, so the site remains yours. We can also add city pages and a blog if you want to be found in nearby towns.", "Our registered office is in Azamgarh and we also have an office in Mau. Other cities are served remotely, with on-site visits on request.", "Before we start we give you a written list of pages, features and timeline, and after launch we can look after hosting, updates and small changes through our support service."],
    productLabel: "See our website development service →",
  },
  pharmacy: {
    path: "pharmacy-website-development",
    title: "Pharmacy Website Development in Uttar Pradesh",
    description:
      "Website, weekly stock panel and QR code for UP medical stores and hospital pharmacies per the FSDA directive. City pages for Azamgarh, Lucknow, Varanasi and more.",
    intro:
      "Uttar Pradesh's drug regulator has directed retail pharmacies to run a public website. We build it for medical stores and hospital pharmacies. Choose your city below. Azamgarh and Mau have our offices, and other cities are served remotely with visits on request. Please check the latest official FSDA notice for what applies to your shop.",
    productHref: "/contact",
    about: ["A pharmacy website for Uttar Pradesh is a public page that shows the shop name, drug licence details, registered pharmacist, premises and stock information as the regulator requires. We build it, add a weekly stock-update panel and prepare a QR code for the billing counter.", "Rules change, so please verify what applies to your shop with UP FSDA (UPFSDA) once before you go live. We build the pages to match what you tell us and update them when requirements change.", "Prices depend on the pages and features, so please contact us for a quote."],
    productLabel: "Talk to us about your pharmacy website →",
  },
};

export default function ServiceHubPage({ hub }: { hub: HubKey }) {
  const { lang } = useI18n();
  const h = hubs[hub];
  const isHi = lang === "hi" && !!h.titleHi;
  const title = isHi ? h.titleHi! : h.title;

  const items =
    hub === "school"
      ? schoolErpCityPages.map((p) => ({
          slug: p.slug,
          label: isHi ? `${p.hi.cityName} में स्कूल ERP` : `School ERP in ${p.en.cityName}`,
        }))
      : serviceCityLinks
          .filter((p) => p.service === hub)
          .map((p) => {
            const g = serviceFooterGroups[hub];
            return isHi
              ? { slug: p.slug, label: g.hi.label(p.hi) }
              : { slug: p.slug, label: g.en.label(p.en) };
          });

  return (
    <>
      <SEO
        title={title}
        description={h.description}
        path={`/${h.path}`}
        localizedIn={h.titleHi ? ["en", "hi"] : ["en"]}
      />
      <PageHero eyebrow={isHi ? "हमारी सेवा क्षेत्र" : "Where we work"} title={title} description={isHi ? h.introHi : h.intro} />
      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          {!isHi && h.about && (
            <div className="mb-10 space-y-3">
              <h2 className="font-display text-xl font-semibold text-ink-900 dark:text-mist-100">About this service</h2>
              {h.about.map((t) => (
                <p key={t} className="text-[14px] leading-relaxed text-ink-500 dark:text-mist-200/70">{t}</p>
              ))}
              {hub === "pharmacy" && (
                <div className="mt-5 rounded-lg border-l-4 border-brand-orange bg-brand-orange/5 px-4 py-3">
              <p className="text-[12.5px] font-semibold text-brand-orange">Please verify with UP FSDA (UPFSDA)</p>
              <p className="mt-1 text-[13.5px] italic leading-relaxed text-ink-700 dark:text-mist-200/80">
                Ask your drug licensing office which category your licence falls in and what exactly it has to show.
              </p>
            </div>
              )}
              <h2 className="pt-4 font-display text-xl font-semibold text-ink-900 dark:text-mist-100">Choose your city</h2>
            </div>
          )}
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {items.map((it) => (
              <li key={it.slug}>
                <Link
                  to={`/${lang}/${h.path}/${it.slug}`}
                  className="flex items-center gap-2.5 rounded-lg border border-ink-900/10 bg-white/90 px-4 py-3 text-[14px] text-ink-700 hover:border-brand-orange/40 hover:text-brand-orange"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-brand-orange" />
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <Link to={`/${lang}${h.productHref}`} className="text-[13px] text-brand-orange hover:underline">
              {h.productLabel}
            </Link>
            {hub === "pharmacy" && (
              <Link to={`/${lang}/blog/up-fsda-pharmacy-website-rule-explained`} className="text-[13px] text-ink-500 hover:text-brand-orange">
                Read: the UP FSDA pharmacy website rule, explained
              </Link>
            )}
            {hub === "pharmacy" && (
              <Link to={`/${lang}/blog/what-to-put-on-a-medical-store-website`} className="text-[13px] text-ink-500 hover:text-brand-orange">
                Read: what to put on a medical store website, page by page
              </Link>
            )}
            {hub === "pharmacy" && (
              <Link to={`/${lang}/blog/weekly-stock-update-routine-for-chemists`} className="text-[13px] text-ink-500 hover:text-brand-orange">
                Read: a simple weekly stock update routine for chemists
              </Link>
            )}
            {hub === "pharmacy" && (
              <Link to={`/${lang}/blog/pharmacy-counter-qr-code-placement-guide`} className="text-[13px] text-ink-500 hover:text-brand-orange">
                Read: the counter QR code, placement and link guide
              </Link>
            )}
            <CTAButton href={`/${lang}/contact`}>{isHi ? "हमसे बात करें" : "Talk to Us"}</CTAButton>
          </div>
        </Container>
      </section>
      <FooterCTA />
    </>
  );
}
