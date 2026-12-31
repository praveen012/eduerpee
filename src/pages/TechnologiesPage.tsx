import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { useLocalizedSeo } from "@/data/useLocalizedSeo";

export default function TechnologiesPage() {
  const seo = useLocalizedSeo("technologies");
  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path="/technologies"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Technology Stack",
          url: "https://www.eduerpee.com/en/technologies",
          description: "The frontend, backend, database, cloud and AI technologies EduErpee Technology builds with.",
          isPartOf: { "@type": "Organization", name: "EduErpee Technology Private Limited", url: "https://www.eduerpee.com" },
        }}
      />
      <PageHero eyebrow="Technology Ecosystem" title="Industry-Proven Technology, Selected For Longevity" />
      <section className="pt-12">
        <div className="mx-auto max-w-3xl px-6 text-center text-[14px] leading-relaxed text-ink-500 dark:text-mist-200/70">
          <p>
            We choose widely used technology with strong communities, so your system can be maintained by us or by any other
            competent team. Web interfaces are built with React and TypeScript, backends with common frameworks and databases,
            and hosting on major cloud providers or simple servers depending on your traffic and budget. For AI features we
            work with OpenAI, Anthropic's Claude and Microsoft Azure AI. We explain each choice in plain language and put the
            decisions in writing. You always receive the source code and access details for what we build for you, so you are
            never tied to us.
          </p>
        </div>
      </section>
      <TechStackSection />
      <FooterCTA />
    </>
  );
}
