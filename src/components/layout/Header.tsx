import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Search, ChevronDown, Globe2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { CTAButton } from "@/components/common/CTAButton";
import { Icon } from "@/utils/icon";
import { primaryNav } from "@/data/nav";
import { useI18n } from "@/i18n/I18nProvider";
import { trackEvent } from "@/utils/analytics";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const { t, lang, languages, currentLanguage, setLanguage } = useI18n();
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const withLang = (href: string) => `/${lang}${href === "/" ? "" : href}`;

  const openWithDelay = (label: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const closeWithDelay = () => {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-ink-900/8 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.18)]"
          : "bg-white/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <Container className="flex min-h-[76px] items-center justify-between gap-4 py-1">
        <Link to={withLang("/")} className="flex shrink-0 items-center">
          <img
            src="/logo-lockup.webp"
            width={594}
            height={192}
            alt="EduErpee Technology"
            className="h-[48px] w-auto sm:h-[56px]"
          />
        </Link>
        <span className="hidden h-10 w-px shrink-0 bg-ink-900/10 xl:block" aria-hidden="true" />

        <nav className="hidden lg:flex flex-1 items-center gap-0.5 xl:pl-2">
          {primaryNav.map((item, index) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && openWithDelay(item.label)}
              onMouseLeave={() => item.children && closeWithDelay()}
            >
              <NavLink
                to={withLang(item.href)}
                className={({ isActive }) =>
                  `relative flex items-center gap-1 rounded-md px-3 py-2 text-[15px] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-[15px] after:h-[2px] after:rounded-full after:transition-colors ${
                    isActive
                      ? "text-brand-orange after:bg-brand-orange"
                      : "text-ink-800 after:bg-transparent hover:text-brand-orange"
                  }`
                }
              >
                {item.label}
                {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
              </NavLink>

              {item.children && openMenu === item.label && (
                <div
                  className={`absolute top-full mt-1 w-[560px] rounded-lg border border-ink-900/8 bg-white p-3 shadow-xl shadow-ink-900/10 ${
                    // Edge-aware anchoring: items in the first half of the
                    // nav anchor to their own left edge, items in the
                    // second half anchor to their own right edge — a
                    // fixed-width dropdown centered under a trigger near
                    // either edge of the viewport (like the first nav
                    // item) otherwise clips off-screen, hiding content
                    // rather than just looking imperfectly centered.
                    index < primaryNav.length / 2 ? "left-0" : "right-0"
                  }`}
                  onMouseEnter={() => openWithDelay(item.label)}
                  onMouseLeave={closeWithDelay}
                >
                  <div className="grid grid-cols-2 gap-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={withLang(child.href)}
                        className="flex items-start gap-3 rounded-md p-3 hover:bg-brand-orange/5 transition-colors"
                      >
                        {child.icon && (
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-orange/10 text-brand-orange">
                            <Icon name={child.icon} className="h-4 w-4" />
                          </span>
                        )}
                        <span className="text-[13.5px] font-medium text-ink-800 leading-snug">
                          {child.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden lg:flex shrink-0 items-center gap-1.5">
          <button
            aria-label="Search"
            className="rounded-full p-2 text-ink-700 hover:bg-ink-900/5 transition-colors"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[13px] font-medium text-ink-700 hover:bg-ink-900/5 transition-colors"
            >
              <Globe2 className="h-4 w-4" />
              {currentLanguage.code.toUpperCase()}
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-1 max-h-80 w-56 overflow-y-auto rounded-2xl border border-ink-900/8 bg-white p-1.5 shadow-xl">
                {languages
                  .filter((l) => l.implemented)
                  .map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
                        l.code === lang
                          ? "bg-brand-orange/10 text-brand-orange"
                          : "text-ink-700 hover:bg-mist-50"
                      }`}
                    >
                      <span>{l.nativeLabel}</span>
                    </button>
                  ))}
              </div>
            )}
          </div>

          <CTAButton
            href={withLang("/contact")}
            size="md"
            className="!rounded-full whitespace-nowrap shadow-[0_8px_20px_-8px_rgba(232,100,10,0.7)]"
            onClick={() => trackEvent("cta_click", { cta: "header_get_consultation" })}
          >
            {t.nav.getConsultation}
          </CTAButton>
        </div>

        <button
          className="lg:hidden rounded-md p-2 text-ink-800"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {mobileOpen && (
        <div className="lg:hidden max-h-[calc(100vh-76px)] overflow-y-auto border-t border-ink-900/8 bg-white">
          <Container className="flex flex-col py-3">
            {primaryNav.map((item) => (
              <div key={item.label} className="border-b border-ink-900/6 last:border-b-0">
                <div className="flex items-stretch">
                  <Link
                    to={withLang(item.href)}
                    className="flex min-h-[48px] flex-1 items-center text-[15.5px] font-semibold text-ink-800"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      aria-label={`${item.label} menu`}
                      aria-expanded={mobileSection === item.label}
                      onClick={() => setMobileSection((v) => (v === item.label ? null : item.label))}
                      className="flex h-12 w-12 items-center justify-center text-ink-500"
                    >
                      <ChevronDown
                        className={`h-5 w-5 transition-transform ${mobileSection === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}
                </div>
                {item.children && mobileSection === item.label && (
                  <div className="mb-2 ml-1 flex flex-col border-l border-ink-900/10 pl-3">
                    {item.children.map((c) => (
                      <Link
                        key={c.label}
                        to={withLang(c.href)}
                        className="flex min-h-[44px] items-center text-[14px] text-ink-700 hover:text-brand-orange"
                        onClick={() => setMobileOpen(false)}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Language">
              {languages
                .filter((l) => l.implemented)
                .map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => {
                      setLanguage(l.code);
                      setMobileOpen(false);
                    }}
                    className={`min-h-[40px] rounded-full border px-4 text-[13px] font-medium transition-colors ${
                      l.code === lang
                        ? "border-brand-orange bg-brand-orange/10 text-brand-orange"
                        : "border-ink-900/12 text-ink-700 hover:border-brand-orange"
                    }`}
                  >
                    {l.nativeLabel}
                  </button>
                ))}
            </div>

            <div className="mt-4 flex gap-2 pb-2">
              <CTAButton
                href={withLang("/contact")}
                className="flex-1 justify-center"
                onClick={() => {
                  trackEvent("cta_click", { cta: "header_mobile_get_consultation" });
                  setMobileOpen(false);
                }}
              >
                {t.nav.getConsultation}
              </CTAButton>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
