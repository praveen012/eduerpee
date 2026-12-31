import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/common/Container";
import { useI18n } from "@/i18n/I18nProvider";
import { contactInfo } from "@/data/content";
import { primaryNav } from "@/data/nav";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon, WhatsappIcon } from "@/components/common/SocialIcons";

// One link per service; each leads to an index page that links to every city page.
const localHubs = [
  { href: "/school-erp-software", en: "School ERP in Purvanchal", hi: "पूर्वांचल में स्कूल ERP" },
  { href: "/hospital-management-software", en: "Hospital Management Software", hi: "हॉस्पिटल मैनेजमेंट सॉफ्टवेयर" },
  { href: "/institute-management-software", en: "Coaching & Institute Software", hi: "कोचिंग व इंस्टीट्यूट सॉफ्टवेयर" },
  { href: "/website-development-company", en: "Website Development", hi: "वेबसाइट डेवलपमेंट" },
  { href: "/custom-erp-development/purvanchal", en: "Custom ERP Development", hi: "कस्टम ERP डेवलपमेंट" },
  { href: "/pharmacy-website-development", en: "Pharmacy Website Development", hi: "", enOnly: true },
] as { href: string; en: string; hi: string; enOnly?: boolean }[];

export function Footer() {
  const { t, lang } = useI18n();
  // Service + city landing pages exist only in English and Hindi, so the
  // footer link groups for them are shown only there.
  const hasCityPages = lang === "en" || lang === "hi";
  const withLang = (href: string) => `/${lang}${href === "/" ? "" : href}`;
  const solutions = primaryNav.find((n) => n.label === "Solutions")?.children ?? [];
  const services = primaryNav.find((n) => n.label === "Services")?.children ?? [];

  return (
    <footer className="bg-navy-950 text-mist-200">
      <Container className="py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6 [&>*]:min-w-0">
          <div className="col-span-2">
            <img src="/logo-lockup-light.webp" width={594} height={192} loading="lazy" decoding="async" alt="EduErpee Technology" className="h-12 w-auto" />
            <p className="mt-4 text-[13.5px] leading-relaxed text-mist-200/60 max-w-xs">
              {t.footer.tagline} EduErpee Technology Private Limited delivers ERP, software, cloud and
              AI solutions for businesses across USA, EU and India.
            </p>
            <div className="mt-5 flex gap-3">
              <a href={contactInfo.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-md bg-white/5 p-2 hover:bg-[var(--color-copper)] hover:text-white transition-colors">
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-md bg-white/5 p-2 hover:bg-[var(--color-copper)] hover:text-white transition-colors">
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-md bg-white/5 p-2 hover:bg-[var(--color-copper)] hover:text-white transition-colors">
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="rounded-md bg-white/5 p-2 hover:bg-[var(--color-copper)] hover:text-white transition-colors">
                <YoutubeIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.social.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="rounded-md bg-white/5 p-2 hover:bg-[var(--color-copper)] hover:text-white transition-colors">
                <WhatsappIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-200/40">
              {t.footer.solutions}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {solutions.map((s) => (
                <li key={s.label}>
                  <Link to={withLang(s.href)} className="inline-block py-1.5 text-[13.5px] text-mist-200/70 hover:text-brand-orange transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-200/40">
              {t.footer.services}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.label}>
                  <Link to={withLang(s.href)} className="inline-block py-1.5 text-[13.5px] text-mist-200/70 hover:text-brand-orange transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-200/40">
              {t.footer.company}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                ["About Us", "/about"],
                ["Locations", "/locations"],
                ["Case Studies", "/case-studies"],
                ["Our Team", "/team"],
                ["Careers", "/careers"],
                ["Blog", "/blog"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link to={withLang(href)} className="inline-block py-1.5 text-[13.5px] text-mist-200/70 hover:text-brand-orange transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-200/40">
              {t.footer.contact}
            </h3>
            <ul className="mt-4 space-y-3 text-[13.5px] text-mist-200/70">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-brand-orange" />
                <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="inline-block py-1">{contactInfo.phone}</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-brand-orange" />
                <a href={`mailto:${contactInfo.email}`} className="inline-block min-w-0 break-all py-1">{contactInfo.email}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-brand-orange" />
                <span>Azamgarh, Mau &amp; Greater Noida, Uttar Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        {hasCityPages && (
          <div className="mt-12 border-t border-white/10 pt-8">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-200/40">
              {lang === "hi" ? "पूर्वांचल में हमारी सेवाएं" : "Our services across Purvanchal"}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {localHubs
                .filter((h) => !h.enOnly || lang === "en")
                .map((h) => (
                  <li key={h.href}>
                    <Link
                      to={withLang(h.href)}
                      className="inline-block py-1.5 text-[13.5px] text-mist-200/70 hover:text-brand-orange transition-colors"
                    >
                      {lang === "hi" ? h.hi : h.en}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        )}

        <div className="mt-14 border-t border-white/10 pt-8 pb-16 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between md:pb-0">
          <p className="text-[12.5px] text-mist-200/40">
            © {new Date().getFullYear()} EduErpee Technology Private Limited. {t.footer.rights}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-mist-200/50">
            <Link to={withLang("/privacy-policy")} className="inline-block py-1 hover:text-mist-100">Privacy Policy</Link>
            <Link to={withLang("/terms-and-conditions")} className="inline-block py-1 hover:text-mist-100">Terms &amp; Conditions</Link>
            <Link to={withLang("/cookie-policy")} className="inline-block py-1 hover:text-mist-100">Cookie Policy</Link>
            <Link to={withLang("/disclaimer")} className="inline-block py-1 hover:text-mist-100">Disclaimer</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
