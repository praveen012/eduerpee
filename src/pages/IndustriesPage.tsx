import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { industries } from "@/data/content";
import { useLocalizedSeo } from "@/data/useLocalizedSeo";

export default function IndustriesPage() {
  const seo = useLocalizedSeo("industries");
  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path="/industries"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Industries We Serve",
          url: "https://www.eduerpee.com/en/industries",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: industries.map((ind, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: ind.title,
            })),
          },
        }}
      />
      <PageHero eyebrow="Industries" title="We've Solved Problems In Your Industry" />
      <section className="pt-12">
        <div className="mx-auto max-w-3xl px-6 text-center text-[14px] leading-relaxed text-ink-500 dark:text-mist-200/70">
          <p>
            Every industry has its own records, rules and daily routines. We start by learning how your business runs and then
            choose software that fits it, instead of forcing you into a generic tool. Our strongest experience is in schools,
            hospitals, coaching institutes and pharmacies, and we also build websites, apps and custom ERP for retail,
            manufacturing, logistics and other businesses. Not sure whether we fit your industry? Tell us what you do and we
            will give you an honest answer. We would rather say no than sell software that does not suit your business.
          </p>
        </div>
      </section>
      <IndustriesSection />
      <FooterCTA />
    </>
  );
}
