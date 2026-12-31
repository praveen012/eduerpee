import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play, Brain, LayoutGrid, MapPin, Cloud, Users, Globe2, Rocket, Gem } from "lucide-react";
import type { ReactNode } from "react";
import { CTAButton } from "@/components/common/CTAButton";
import { Container } from "@/components/common/Container";
import { HeroBackdrop } from "@/components/common/HeroBackdrop";
import { RotatingGlobe } from "@/components/common/RotatingGlobe";
import { useI18n } from "@/i18n/I18nProvider";
import { trackEvent } from "@/utils/analytics";
import { clients, contactInfo, solutions } from "@/data/content";

// Labels for the four headline figures in the hero card (languages not listed fall back to
// English). The figures come from site data so they always match what the site shows:
// featured clients, offices (Azamgarh + Greater Noida) and ready-made products. Only the
// satisfaction figure is a stated claim; the rest are countable facts.
const statLabels: Record<string, [string, string, string, string]> = {
  en: ["Featured Clients", "Offices", "Ready Products", "Client Satisfaction"],
  hi: ["प्रदर्शित क्लाइंट्स", "कार्यालय", "रेडी प्रोडक्ट्स", "क्लाइंट संतुष्टि"],
  es: ["Clientes Destacados", "Oficinas", "Productos Listos", "Satisfacción del Cliente"],
  ar: ["عملاء مميزون", "مكاتب", "منتجات جاهزة", "رضا العملاء"],
  fr: ["Clients Présentés", "Bureaux", "Produits Prêts", "Satisfaction Client"],
  de: ["Vorgestellte Kunden", "Standorte", "Fertige Produkte", "Kundenzufriedenheit"],
  pt: ["Clientes em Destaque", "Escritórios", "Produtos Prontos", "Satisfação do Cliente"],
};

// Index 0 (featured clients) is intentionally not shown; the card shows three figures.
const statValues = [
  String(clients.length),
  String(contactInfo.offices.length),
  String(solutions.filter((s) => s.id !== "custom-erp").length),
  "99.9%",
];
const statIcons = [Users, Globe2, Rocket, Gem];

interface Chip {
  label: string;
  icon: ReactNode;
  top: string;
  left: string;
  delay: number;
}

const chipIcon = "h-[18px] w-[18px] text-brand-orange";
const chips: Chip[] = [
  { label: "AI & Automation", icon: <Brain className={chipIcon} />, top: "5%", left: "-2%", delay: 0 },
  { label: "Custom ERP", icon: <LayoutGrid className={chipIcon} />, top: "14%", left: "76%", delay: 0.8 },
  { label: "USA", icon: <MapPin className={chipIcon} />, top: "33%", left: "-6%", delay: 0.4 },
  { label: "Delhi NCR", icon: <MapPin className={chipIcon} />, top: "41%", left: "80%", delay: 1.2 },
  { label: "UAE & GCC", icon: <MapPin className={chipIcon} />, top: "55%", left: "-2%", delay: 0.2 },
  { label: "Azamgarh (HQ)", icon: <MapPin className={chipIcon} />, top: "54%", left: "78%", delay: 1 },
  { label: "Cloud-Native", icon: <Cloud className={chipIcon} />, top: "74%", left: "-4%", delay: 0.6 },
];

export function Hero() {
  const { t, lang } = useI18n();
  const reducedMotion = useReducedMotion();
  const [globeLive, setGlobeLive] = useState(false);
  const labels = statLabels[lang] ?? statLabels.en;

  return (
    <section className="relative overflow-hidden">
      <HeroBackdrop />

      <Container className="relative pt-10 pb-8 sm:pt-14 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.18fr_1fr] lg:gap-2">
          {/* initial={false}: the prerendered hero is already visible, so it must not be
              reset to opacity 0 on load (that delayed the largest paint on mobile). */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="max-w-[700px] text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-ink-900/8 bg-white/80 px-4 py-2 text-[13px] font-medium text-ink-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-orange" />
              {t.hero.eyebrow}
            </span>
            <h1 className={`mt-6 font-display text-[38px] font-extrabold leading-[1.05] ${lang === "hi" || lang === "ar" ? "tracking-normal" : "tracking-[-0.03em]"} text-navy-950 sm:text-[54px] lg:text-[46px] xl:text-[52px]`}>
              <span className="block">{t.hero.headlinePart1}</span>{" "}
              <span className="block">{t.hero.headlinePart2}</span>{" "}
              <span className="block text-brand-orange">{t.hero.headlinePart3}</span>
            </h1>
            <p className="mx-auto mt-7 max-w-[560px] text-[16px] leading-[1.65] text-ink-700 sm:text-[17px] lg:mx-0">
              {t.hero.subhead}
            </p>
            {lang === "en" && (
              <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start" aria-label="AI capabilities">
                {["AI agents and chatbots", "Workflow automation", "AI-ready ERP"].map((c) => (
                  <li key={c} className="rounded-full border border-ink-900/10 bg-white/80 px-3 py-1 text-[12.5px] font-medium text-ink-700">
                    {c}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
              <CTAButton
                href={`/${lang}/contact`}
                size="lg"
                className="shadow-[0_14px_28px_-12px_rgba(232,100,10,0.75)]"
                onClick={() => trackEvent("cta_click", { cta: "hero_start_project" })}
              >
                {t.hero.ctaPrimary}
              </CTAButton>
              <CTAButton
                href={`/${lang}/solutions`}
                size="lg"
                variant="secondary"
                icon={false}
                className="shadow-sm"
                onClick={() => trackEvent("cta_click", { cta: "hero_explore_solutions" })}
              >
                <Play className="h-4 w-4 fill-current" />
                {t.hero.ctaSecondary}
              </CTAButton>
            </div>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mx-auto w-full max-w-[600px]"
          >
            {/* Decorative artwork: a rendered globe with the real service
                areas (Azamgarh, Delhi NCR, UAE, Europe) marked on it. The
                headline and copy stay real text beside it. */}
            <img
              src="/hero-globe-1000.webp"
              srcSet="/hero-globe-600.webp 600w, /hero-globe-800.webp 800w, /hero-globe-1000.webp 1000w"
              sizes="(min-width: 1024px) 560px, 90vw"
              width={1000}
              height={917}
              alt="Globe marking EduErpee service areas: Azamgarh, Delhi NCR, UAE and Europe"
              fetchPriority="high"
              decoding="async"
              className={`relative z-0 h-auto w-full select-none transition-opacity duration-500 ${globeLive ? "opacity-0" : "opacity-100"}`}
              draggable={false}
            />
            <RotatingGlobe
              onReady={() => setGlobeLive(true)}
              className={`pointer-events-none absolute inset-0 z-0 h-full w-full transition-opacity duration-500 ${globeLive ? "opacity-100" : "opacity-0"}`}
            />
            {chips.map((c) => (
              <motion.span
                key={c.label}
                className="absolute z-10 hidden items-center gap-2 whitespace-nowrap rounded-full bg-white/95 px-3.5 py-2 text-[13px] font-semibold text-navy-950 shadow-[0_10px_28px_-10px_rgba(15,42,90,0.35)] ring-1 ring-ink-900/5 md:inline-flex"
                style={{ top: c.top, left: c.left }}
                animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
              >
                {c.icon}
                {c.label}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Headline numbers, confirmed by the business. */}
        <div className="relative mt-4 rounded-3xl bg-white/95 px-3 py-5 shadow-[0_18px_50px_-24px_rgba(15,42,90,0.35)] ring-1 ring-ink-900/5 sm:px-6 lg:mt-2">
          <div className="grid grid-cols-2 gap-y-5 sm:grid-cols-3">
            {statValues.map((value, i) => {
              if (i === 0) return null;
              const StatIcon = statIcons[i];
              return (
                <div
                  key={value}
                  className={`flex items-center gap-3 px-3 sm:justify-center sm:gap-4 sm:px-6 ${
                    i === 1 ? "" : "sm:border-l sm:border-brand-orange/30"
                  } ${i === 2 ? "border-l border-brand-orange/30" : ""} ${i === 3 ? "col-span-2 justify-center sm:col-span-1" : ""}`}
                >
                  <StatIcon className="h-9 w-9 shrink-0 text-brand-orange sm:h-10 sm:w-10" strokeWidth={1.5} />
                  <div>
                    <p className="font-display text-[24px] font-extrabold leading-none tracking-tight text-navy-950 sm:text-[28px]">
                      {value}
                    </p>
                    <p className="mt-1 text-[13px] leading-tight text-ink-500 sm:text-[14px]">{labels[i]}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
