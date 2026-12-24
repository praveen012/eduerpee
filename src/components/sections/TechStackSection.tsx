import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Icon } from "@/utils/icon";
import { techStack } from "@/data/content";
import { useI18n } from "@/i18n/I18nProvider";

export function TechStackSection() {
  const { t } = useI18n();
  return (
    <section id="technologies" className="relative overflow-hidden py-20 sm:py-28 bg-gradient-to-b from-white to-[#F1F6FF]">
      <Container className="relative">
        <SectionHeader
          eyebrow={t.technologies.eyebrow}
          heading={t.technologies.heading}
          description={t.technologies.description}
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {techStack.map((cat) => (
            <div
              key={cat.category}
              className="group rounded-2xl border border-ink-900/8 bg-white p-5 shadow-[0_10px_30px_-18px_rgba(15,42,90,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-orange/40"
            >
              <div className="flex items-center gap-2">
                <Icon name={cat.icon} className="h-4 w-4 text-brand-orange transition-transform duration-300 group-hover:scale-110" />
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">
                  {cat.category}
                </h3>
              </div>
              <ul className="mt-4 space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className="text-[13px] text-ink-700">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
