import { useParams, Navigate, Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { CTAButton } from "@/components/common/CTAButton";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { Icon } from "@/utils/icon";
import { solutions } from "@/data/content";
import { useLocalizedContent } from "@/data/useLocalizedContent";
import { useI18n } from "@/i18n/I18nProvider";
import {
  solutionDetailLabels,
  solutionDetailsEn,
  solutionDetailsHi,
} from "@/data/solutionDetails";

export default function SolutionDetailPage() {
  const { slug } = useParams();
  const { lang } = useI18n();
  const { solutions: localizedSolutions } = useLocalizedContent();
  const solution = solutions.find((s) => s.href === `/solutions/${slug}`);
  const localizedSolution = localizedSolutions.find((s) => s.href === `/solutions/${slug}`);

  if (!solution || !localizedSolution) return <Navigate to={`/${lang}/404`} replace />;

  // Hindi has its own copy; every other language falls back to English.
  const labels = solutionDetailLabels[lang === "hi" ? "hi" : "en"];
  const detail =
    (lang === "hi" ? solutionDetailsHi[solution.id] : undefined) ?? solutionDetailsEn[solution.id];

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `${labels.nameLead} ${localizedSolution.title}`,
      applicationCategory: "BusinessApplication",
      description: localizedSolution.description,
      offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
      provider: { "@type": "Organization", name: "Eduerpee Technology", url: "https://www.eduerpee.com" },
    },
  ];
  if (detail) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: detail.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  const h2 = "font-display text-xl font-semibold text-ink-900 dark:text-mist-100";
  const para = "mt-3 text-[14px] leading-relaxed text-ink-500 dark:text-mist-200/70";

  return (
    <>
      <SEO
        title={localizedSolution.title}
        description={localizedSolution.description}
        path={solution.href}
        jsonLd={jsonLd}
      />
      <PageHero
        eyebrow={labels.eyebrow}
        title={localizedSolution.title}
        description={localizedSolution.description}
        icon={<Icon name={solution.icon} className="h-6 w-6" />}
      />

      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            {detail && (
              <>
                <div>
                  <h2 className={h2}>{labels.problem}</h2>
                  <p className={para}>{detail.problem}</p>
                </div>
                <div>
                  <h2 className={h2}>{labels.whoFor}</h2>
                  <p className={para}>{detail.whoFor}</p>
                </div>
              </>
            )}

            <div>
              <h2 className={h2}>{labels.features}</h2>
              {detail ? (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {detail.highlights.map((h) => (
                    <div key={h.title} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      <div>
                        <h3 className="text-[13.5px] font-medium text-ink-800 dark:text-mist-200">{h.title}</h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-ink-500 dark:text-mist-200/65">{h.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-2">
                  {localizedSolution.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-[13.5px] text-ink-700 dark:text-mist-200/85">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-orange" />
                      {f}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {detail && (
              <>
                <div>
                  <h2 className={h2}>{labels.deployment}</h2>
                  <p className={para}>{detail.deployment}</p>
                  {lang === "en" && detail.relatedLink && (
                    <p className={para}>
                      {detail.relatedLink.text}{" "}
                      <Link to={`/${lang}${detail.relatedLink.href}`} className="text-brand-orange hover:underline">
                        {detail.relatedLink.label}
                      </Link>
                    </p>
                  )}
                </div>

                <div>
                  <h2 className={h2}>{labels.faq}</h2>
                  <div className="mt-4 space-y-4">
                    {detail.faqs.map((f) => (
                      <div key={f.q}>
                        <h3 className="text-[13.5px] font-medium text-ink-800 dark:text-mist-200">{f.q}</h3>
                        <p className="mt-1 text-[13px] text-ink-500 dark:text-mist-200/65">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          <aside className="rounded-lg border border-ink-900/10 dark:border-white/10 p-6 h-fit">
            <h3 className="font-display text-[15px] font-semibold text-ink-900 dark:text-mist-100">
              {labels.demoTitle}
            </h3>
            <p className="mt-2 text-[13px] text-ink-500 dark:text-mist-200/70">
              {labels.demoText(localizedSolution.title)}
            </p>
            <CTAButton href={`/${lang}/contact`} className="mt-5 w-full justify-center">
              {labels.demoCta}
            </CTAButton>
            <Link
              to={`/${lang}/solutions`}
              className="mt-3 block text-center text-[12.5px] text-ink-500 dark:text-mist-200/60 hover:text-brand-orange"
            >
              {labels.back}
            </Link>
          </aside>
        </Container>
      </section>
      <FooterCTA />
    </>
  );
}
