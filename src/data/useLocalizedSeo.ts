import { useI18n } from "@/i18n/I18nProvider";
import { seoBase, legalSuffixBase, type SeoPageKey } from "./seo";
import { seoTranslations, legalSuffixTranslations } from "./seoTranslations";

/**
 * Localized SEO title/description for a static page (see seo.ts for the key
 * list). English (seo.ts) is the source of truth; a language missing a
 * translation for this key silently falls back to English.
 */
export function useLocalizedSeo(key: SeoPageKey) {
  const { lang } = useI18n();
  return seoTranslations[lang]?.[key] ?? seoBase[key];
}

/** Localized suffix for legal-page SEO descriptions (LegalPage.tsx). */
export function useLocalizedLegalSuffix() {
  const { lang } = useI18n();
  return legalSuffixTranslations[lang] ?? legalSuffixBase;
}
