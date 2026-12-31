import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { TeamCard } from "@/components/cards/TeamCard";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { team } from "@/data/content";
import { useLocalizedContent } from "@/data/useLocalizedContent";
import { useLocalizedSeo } from "@/data/useLocalizedSeo";

export default function TeamPage() {
  const { team: localizedTeam } = useLocalizedContent();
  const seo = useLocalizedSeo("team");
  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path="/team"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Our Team",
          url: "https://www.eduerpee.com/en/team",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: team.map((m, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Person",
                name: m.name,
                jobTitle: m.role,
                description: m.bio,
                ...(m.photoUrl ? { image: `https://www.eduerpee.com${m.photoUrl}` } : {}),
                worksFor: { "@type": "Organization", name: "EduErpee Technology Private Limited" },
              },
            })),
          },
        }}
      />
      <PageHero eyebrow="Our Leadership" title="The People Behind Your Success" />
      <section className="py-16 sm:py-24">
        <Container>
          <p className="mx-auto mb-12 max-w-3xl text-center text-[14px] leading-relaxed text-ink-500 dark:text-mist-200/70">
            EduErpee Technology is run by a small team of directors, developers and sales and support staff based in Azamgarh
            and Mau. The people below plan your project, build it and look after it after launch. If you want to speak to
            someone directly, call +91 91980 42867 or write to support@eduerpee.com. Our offices are in Azamgarh and Mau, with a branch in Greater Noida, and we also work with clients remotely.
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {localizedTeam.map((m) => (
              <TeamCard key={m.id} member={m} />
            ))}
          </div>
        </Container>
      </section>
      <FooterCTA />
    </>
  );
}
