import { SEO } from "@/components/common/SEO";
import { useLocalizedSeo } from "@/data/useLocalizedSeo";
import { PageHero } from "@/components/common/PageHero";
import { About } from "@/components/sections/About";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { FooterCTA } from "@/components/sections/FooterCTA";

export default function AboutPage() {
  const seo = useLocalizedSeo("about");
  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path="/about"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About EduErpee Technology",
          url: "https://www.eduerpee.com/en/about",
          mainEntity: {
            "@type": "Organization",
            name: "EduErpee Technology Private Limited",
            url: "https://www.eduerpee.com",
            description:
              "A trusted IT partner delivering innovative software solutions for over a decade — ERP, software, cloud and AI for businesses across USA, EU and India.",
          },
        }}
      />
      <PageHero
        eyebrow="About EduErpee"
        title="Technology That Solves Real Business Problems"
        description="A trusted IT partner delivering innovative software solutions for over a decade."
      />
      <About />
      <WhyUsSection />
      <TeamSection />
      <FooterCTA />
    </>
  );
}
