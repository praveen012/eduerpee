import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useI18n } from "@/i18n/I18nProvider";

const regions = ["India", "USA", "Europe", "Middle East", "Asia-Pacific"];

export function GlobalPresenceSection() {
  const { t } = useI18n();
  return (
    <section className="py-20 sm:py-28 bg-white">
      <Container>
        <SectionHeader
          eyebrow={t.globalPresence.eyebrow}
          heading={t.globalPresence.heading}
          description={t.globalPresence.description}
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {regions.map((r) => (
            <span
              key={r}
              className="rounded-full border border-ink-900/10 bg-mist-50 px-4 py-2 text-[13px] font-semibold text-ink-800 shadow-sm"
            >
              {r}
            </span>
          ))}
        </div>
        <p className="mt-6 max-w-xl text-[12.5px] text-ink-500">
          "Global Delivery" means EduErpee builds and supports software for clients in these regions
          remotely. Physical offices currently operate only in Azamgarh, Mau and Greater Noida, Uttar
          Pradesh, India.
        </p>
      </Container>
    </section>
  );
}
