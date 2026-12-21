import { useMemo } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { cityPages, type CityPage } from "@/data/cityPages";
import { cityPagesTranslations } from "@/data/cityPagesTranslations";

/**
 * English (cityPages.ts) is the single source of truth for shape/slug/
 * services/isHq. This overlays the current language's translated city name,
 * SEO fields, hero copy, local context and FAQs — same fallback pattern as
 * useLocalizedBlogPost.ts: a city or language missing a translation silently
 * falls back to English.
 */
export function useLocalizedCityPage(slug: string | undefined): CityPage | undefined {
  const { lang } = useI18n();
  return useMemo(() => {
    const city = cityPages.find((c) => c.slug === slug);
    if (!city) return undefined;
    const o = cityPagesTranslations[city.slug]?.[lang];
    return o
      ? {
          ...city,
          cityName: o.cityName ?? city.cityName,
          seoTitle: o.seoTitle,
          seoDescription: o.seoDescription,
          heroDescription: o.heroDescription,
          localContext: o.localContext,
          faqs: o.faqs,
        }
      : city;
  }, [slug, lang]);
}
