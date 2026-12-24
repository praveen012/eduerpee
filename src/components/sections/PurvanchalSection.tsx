import { Link } from "react-router-dom";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { schoolErpCityPages } from "@/data/schoolErpCityPages";
import { useI18n } from "@/i18n/I18nProvider";

// Homepage block that gives the six Purvanchal School ERP landing pages visible, crawlable
// internal links. Copy is English + Hindi; other languages fall back to English. Honest
// wording only: the one real office is Azamgarh, every other city is served remotely.
const COPY = {
  en: {
    eyebrow: "Purvanchal",
    heading: "School ERP for schools in Azamgarh and Purvanchal",
    description:
      "Eduerpee Technology is headquartered in Azamgarh, Uttar Pradesh. Schools in Azamgarh can get an in-person demo, setup and staff training. Schools in other Purvanchal cities are served remotely, with on-site visits on request.",
    linkText: (city: string) => `School ERP in ${city}`,
    more: "Our Azamgarh office",
    guide: "Read: how to choose a school ERP",
  },
  hi: {
    eyebrow: "पूर्वांचल",
    heading: "आज़मगढ़ और पूर्वांचल के स्कूलों के लिए स्कूल ERP",
    description:
      "Eduerpee Technology का मुख्यालय आज़मगढ़, उत्तर प्रदेश में है। आज़मगढ़ के स्कूलों के लिए डेमो, सेटअप और स्टाफ ट्रेनिंग आमने-सामने हो सकती है। पूर्वांचल के बाकी शहरों के स्कूलों को हम रिमोट से सेवा देते हैं, माँगने पर विज़िट भी करते हैं।",
    linkText: (city: string) => `${city} में स्कूल ERP`,
    more: "हमारा आज़मगढ़ ऑफिस",
    guide: "पढ़ें: सही स्कूल ERP कैसे चुनें",
  },
} as const;

export function PurvanchalSection() {
  const { lang } = useI18n();
  const copy = lang === "hi" ? COPY.hi : COPY.en;
  const key = lang === "hi" ? "hi" : "en";

  return (
    <section id="purvanchal" className="py-20 sm:py-28">
      <Container>
        <SectionHeader eyebrow={copy.eyebrow} heading={copy.heading} description={copy.description} />
        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {schoolErpCityPages.map((page) => (
            <li key={page.slug}>
              <Link
                to={`/${lang}/school-erp-software/${page.slug}`}
                className="block rounded-lg border border-ink-900/10 dark:border-white/10 px-5 py-4 text-[14.5px] font-medium text-ink-900 dark:text-mist-100 hover:border-brand-orange hover:text-brand-orange transition-colors"
              >
                {copy.linkText(page[key].cityName)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px]">
          <Link to={`/${lang}/locations/azamgarh`} className="text-ink-500 dark:text-mist-200/70 hover:text-brand-orange">
            {copy.more}
          </Link>
          <Link
            to={`/${lang}/blog/how-to-choose-school-erp-azamgarh`}
            className="text-ink-500 dark:text-mist-200/70 hover:text-brand-orange"
          >
            {copy.guide}
          </Link>
        </div>
      </Container>
    </section>
  );
}
