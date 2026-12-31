import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { useI18n } from "@/i18n/I18nProvider";
import { useLocalizedSeo } from "@/data/useLocalizedSeo";

export default function ContactPage() {
  const { t } = useI18n();
  const seo = useLocalizedSeo("contact");
  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path="/contact"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact EduErpee Technology",
          url: "https://www.eduerpee.com/en/contact",
          mainEntity: {
            "@type": "Organization",
            name: "EduErpee Technology Private Limited",
            url: "https://www.eduerpee.com",
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer support",
              telephone: "+91-91980-42867",
              email: "support@eduerpee.com",
              areaServed: ["IN", "US", "EU", "AE"],
            },
          },
        }}
      />
      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.heading} description={t.contact.sub} />
      <section className="py-16 sm:py-24">
        <Container>
          <ContactForm />
          <div className="mx-auto mt-14 max-w-3xl space-y-4 text-[14px] leading-relaxed text-ink-500 dark:text-mist-200/70">
            <h2 className="font-display text-xl font-semibold text-ink-900 dark:text-mist-100">How to reach us</h2>
            <p>
              Call +91 91980 42867 or email support@eduerpee.com. Our office hours are Monday to Saturday, 10:00 to 19:00.
              Tell us your business, the city and what you want to solve, and we will reply with the next step.
            </p>
            <h2 className="pt-2 font-display text-xl font-semibold text-ink-900 dark:text-mist-100">Our offices</h2>
            <p>
              <strong>Registered office, Azamgarh:</strong> 519/216A, KATRA, Mubarak Pur, Azamgarh – Sadar, Uttar Pradesh – 276404.
            </p>
            <p>
              <strong>Mau:</strong> Shankar Tiraha, Near Yuva Collection, Muhammadabad Gohna Market, Mau, Uttar Pradesh – 276403.
            </p>
            <p>We also have a branch in Greater Noida. Businesses in other cities are served remotely, and we can visit on request.</p>
            <h2 className="pt-2 font-display text-xl font-semibold text-ink-900 dark:text-mist-100">What happens after you write</h2>
            <p>
              We read your message, ask any missing questions and share a short plan with a quote. For software such as school
              ERP or hospital management we can arrange a demo before you decide.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
