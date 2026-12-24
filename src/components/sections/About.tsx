import { Target, Rocket, Sparkles } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useI18n } from "@/i18n/I18nProvider";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    body: "To empower businesses with affordable, scalable technology solutions that simplify operations, automate workflows and drive measurable growth.",
  },
  {
    icon: Rocket,
    title: "Our Vision",
    body: "To be the most trusted IT partner for SMEs worldwide, known for delivering enterprise-grade solutions at accessible pricing with exceptional support.",
  },
  {
    icon: Sparkles,
    title: "Our Values",
    body: "Customer-first approach, transparent pricing, quality over shortcuts, continuous innovation and unwavering commitment to client success.",
  },
];

const pillarsHi = [
  {
    title: "हमारा मिशन",
    body: "किफ़ायती और स्केलेबल तकनीकी समाधानों से व्यवसायों को सशक्त बनाना, जो कामकाज को आसान करें, वर्कफ़्लो को ऑटोमेट करें और मापने योग्य विकास दें।",
  },
  {
    title: "हमारा विज़न",
    body: "दुनिया भर के छोटे और मध्यम व्यवसायों के लिए सबसे भरोसेमंद आईटी पार्टनर बनना — सुलभ कीमत पर एंटरप्राइज़-स्तर के समाधान और बेहतरीन सपोर्ट के लिए जाना जाना।",
  },
  {
    title: "हमारे मूल्य",
    body: "ग्राहक सबसे पहले, पारदर्शी कीमत, शॉर्टकट के बजाय गुणवत्ता, लगातार नवाचार और क्लाइंट की सफलता के प्रति अटूट प्रतिबद्धता।",
  },
];

export function About() {
  const { t, lang } = useI18n();
  const localized = lang === "hi" ? pillars.map((p, i) => ({ ...p, ...pillarsHi[i] })) : pillars;

  return (
    <section id="about" className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow={t.about.eyebrow}
          heading={t.about.heading}
          description={t.about.description}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {localized.map((p, i) => (
            <div key={pillars[i].title} className="rounded-lg border border-ink-900/10 dark:border-white/10 p-6">
              <p.icon className="h-5 w-5 text-brand-orange" />
              <h3 className="mt-4 font-display text-[15px] font-semibold text-ink-900 dark:text-mist-100">
                {p.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500 dark:text-mist-200/70">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
