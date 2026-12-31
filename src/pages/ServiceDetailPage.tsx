import { useParams, Navigate, Link } from "react-router-dom";
import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { CTAButton } from "@/components/common/CTAButton";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { Icon } from "@/utils/icon";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/data/content";
import { serviceDetails } from "@/data/serviceDetails";
import { useLocalizedContent } from "@/data/useLocalizedContent";
import { useI18n } from "@/i18n/I18nProvider";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { lang } = useI18n();
  const { services: localizedServices } = useLocalizedContent();
  const service = services.find((s) => s.href === `/services/${slug}`);
  const localizedService = localizedServices.find((s) => s.href === `/services/${slug}`);

  if (!service || !localizedService) return <Navigate to={`/${lang}/404`} replace />;

  const detail = serviceDetails[slug ?? ""];
  const h2 = "font-display text-xl font-semibold text-ink-900 dark:text-mist-100";
  const para = "text-[14px] leading-relaxed text-ink-500 dark:text-mist-200/70";

  return (
    <>
      <SEO
        title={localizedService.title}
        description={localizedService.description}
        path={service.href}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: service.title,
            provider: { "@type": "Organization", name: "EduErpee Technology Private Limited" },
            description: service.description,
          },
          ...(detail
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: detail.faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                },
              ]
            : []),
        ]}
      />
      <PageHero
        eyebrow="Service"
        title={localizedService.title}
        description={localizedService.description}
        icon={<Icon name={service.icon} className="h-6 w-6" />}
      />
      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            <p className={para}>
              EduErpee's {localizedService.title.toLowerCase()} team works as an extension of the business —
              transparent pricing, clear communication and delivery timelines that are actually
              kept.
            </p>
            {detail && (
              <>
                <div className="space-y-3">
                  <h2 className={h2}>What this service covers</h2>
                  {detail.overview.map((t) => (
                    <p key={t} className={para}>{t}</p>
                  ))}
                </div>
                <div>
                  <h2 className={h2}>What you get</h2>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {detail.deliverables.map((d) => (
                      <div key={d.title} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                        <div>
                          <h3 className="text-[13.5px] font-medium text-ink-800 dark:text-mist-200">{d.title}</h3>
                          <p className="mt-1 text-[13px] leading-relaxed text-ink-500 dark:text-mist-200/65">{d.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className={h2}>How we work</h2>
                  <ol className="mt-4 space-y-3">
                    {detail.steps.map((st) => (
                      <li key={st.title} className={para}>
                        <strong className="text-ink-800 dark:text-mist-200">{st.title}.</strong> {st.text}
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h2 className={h2}>Who it is for</h2>
                  <p className={`mt-3 ${para}`}>{detail.whoFor}</p>
                </div>
                <div>
                  <h2 className={h2}>Questions we often hear</h2>
                  <div className="mt-4 space-y-4">
                    {detail.faqs.map((f) => (
                      <div key={f.q}>
                        <h3 className="text-[13.5px] font-medium text-ink-800 dark:text-mist-200">{f.q}</h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-ink-500 dark:text-mist-200/65">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <p className={para}>
                  Related:{" "}
                  {detail.related.map((r, i) => (
                    <span key={r.href}>
                      {i > 0 && " · "}
                      <Link to={`/${lang}${r.href}`} className="text-brand-orange hover:underline">{r.label}</Link>
                    </span>
                  ))}
                </p>
              </>
            )}
          </div>
          <aside className="rounded-lg border border-ink-900/10 dark:border-white/10 p-6 h-fit">
            <h3 className="font-display text-[15px] font-semibold text-ink-900 dark:text-mist-100">
              Get a quote
            </h3>
            <CTAButton href={`/${lang}/contact`} className="mt-4 w-full justify-center">
              Talk to an Expert
            </CTAButton>
            <Link
              to={`/${lang}/services`}
              className="mt-3 block text-center text-[12.5px] text-ink-500 dark:text-mist-200/60 hover:text-brand-orange"
            >
              ← Back to all services
            </Link>
          </aside>
        </Container>
      </section>
      <FooterCTA />
    </>
  );
}
