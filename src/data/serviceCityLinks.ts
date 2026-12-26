// Lightweight link index for the footer (kept separate so the full page copy in
// serviceCityPages.ts stays out of the main bundle). Must list the same slugs as the page
// data — scripts check this at build time.
import type { ServiceKey } from "./serviceCityTypes";

export interface ServiceCityLink {
  service: ServiceKey;
  slug: string;
  en: string;
  hi: string;
}

export const serviceCityLinks: ServiceCityLink[] = [
  { service: "hospital", slug: "mau", en: "Mau", hi: "मऊ" },
  { service: "hospital", slug: "azamgarh", en: "Azamgarh", hi: "आज़मगढ़" },
  { service: "hospital", slug: "ballia", en: "Ballia", hi: "बलिया" },
  { service: "hospital", slug: "varanasi", en: "Varanasi", hi: "वाराणसी" },
  { service: "hospital", slug: "ghazipur", en: "Ghazipur", hi: "गाज़ीपुर" },
  { service: "hospital", slug: "gorakhpur", en: "Gorakhpur", hi: "गोरखपुर" },
  { service: "hospital", slug: "jaunpur", en: "Jaunpur", hi: "जौनपुर" },
  { service: "hospital", slug: "deoria", en: "Deoria", hi: "देवरिया" },
  { service: "hospital", slug: "mirzapur", en: "Mirzapur", hi: "मिर्ज़ापुर" },
  { service: "hospital", slug: "kushinagar", en: "Kushinagar", hi: "कुशीनगर" },
  { service: "institute", slug: "azamgarh", en: "Azamgarh", hi: "आज़मगढ़" },
  { service: "institute", slug: "varanasi", en: "Varanasi", hi: "वाराणसी" },
  { service: "institute", slug: "gorakhpur", en: "Gorakhpur", hi: "गोरखपुर" },
  { service: "institute", slug: "jaunpur", en: "Jaunpur", hi: "जौनपुर" },
  { service: "website", slug: "mau", en: "Mau", hi: "मऊ" },
  { service: "website", slug: "azamgarh", en: "Azamgarh", hi: "आज़मगढ़" },
  { service: "website", slug: "varanasi", en: "Varanasi", hi: "वाराणसी" },
  { service: "website", slug: "gorakhpur", en: "Gorakhpur", hi: "गोरखपुर" },
  { service: "website", slug: "ballia", en: "Ballia", hi: "बलिया" },
  { service: "website", slug: "ghazipur", en: "Ghazipur", hi: "गाज़ीपुर" },
  { service: "website", slug: "jaunpur", en: "Jaunpur", hi: "जौनपुर" },
  { service: "website", slug: "deoria", en: "Deoria", hi: "देवरिया" },
  { service: "website", slug: "mirzapur", en: "Mirzapur", hi: "मिर्ज़ापुर" },
  { service: "erp", slug: "purvanchal", en: "Purvanchal", hi: "पूर्वांचल" },
  { service: "pharmacy", slug: "azamgarh", en: "Azamgarh", hi: "Azamgarh" },
  { service: "pharmacy", slug: "mau", en: "Mau", hi: "Mau" },
  { service: "pharmacy", slug: "varanasi", en: "Varanasi", hi: "Varanasi" },
  { service: "pharmacy", slug: "lucknow", en: "Lucknow", hi: "Lucknow" },
  { service: "pharmacy", slug: "ballia", en: "Ballia", hi: "Ballia" },
  { service: "pharmacy", slug: "ghazipur", en: "Ghazipur", hi: "Ghazipur" },
  { service: "pharmacy", slug: "jaunpur", en: "Jaunpur", hi: "Jaunpur" },
  { service: "pharmacy", slug: "gorakhpur", en: "Gorakhpur", hi: "Gorakhpur" },
  { service: "pharmacy", slug: "deoria", en: "Deoria", hi: "Deoria" },
  { service: "pharmacy", slug: "mirzapur", en: "Mirzapur", hi: "Mirzapur" },
  { service: "pharmacy", slug: "ayodhya", en: "Ayodhya", hi: "Ayodhya" },
  { service: "pharmacy", slug: "purvanchal", en: "Purvanchal", hi: "Purvanchal" },
];

export const serviceFooterGroups: Record<
  ServiceKey,
  { path: string; en: { group: string; label: (c: string) => string }; hi: { group: string; label: (c: string) => string } }
> = {
  hospital: {
    path: "hospital-management-software",
    en: { group: "Hospital Management Software", label: (c) => `Hospital Software in ${c}` },
    hi: { group: "हॉस्पिटल मैनेजमेंट सॉफ्टवेयर", label: (c) => `${c} में हॉस्पिटल सॉफ्टवेयर` },
  },
  institute: {
    path: "institute-management-software",
    en: { group: "Coaching & Institute Software", label: (c) => `Coaching & Institute Software in ${c}` },
    hi: { group: "कोचिंग व इंस्टीट्यूट सॉफ्टवेयर", label: (c) => `${c} में कोचिंग व इंस्टीट्यूट सॉफ्टवेयर` },
  },
  website: {
    path: "website-development-company",
    en: { group: "Website Development & Designing", label: (c) => `Website Development in ${c}` },
    hi: { group: "वेबसाइट डेवलपमेंट व डिज़ाइन", label: (c) => `${c} में वेबसाइट डेवलपमेंट` },
  },
  erp: {
    path: "custom-erp-development",
    en: { group: "Custom ERP Development", label: (c) => `Custom ERP Development in ${c}` },
    hi: { group: "कस्टम ERP डेवलपमेंट", label: (c) => `${c} में कस्टम ERP डेवलपमेंट` },
  },
  pharmacy: {
    path: "pharmacy-website-development",
    en: { group: "Pharmacy Website Development", label: (c) => `Pharmacy Website in ${c}` },
    hi: { group: "Pharmacy Website Development", label: (c) => `Pharmacy Website in ${c}` },
  },
};
