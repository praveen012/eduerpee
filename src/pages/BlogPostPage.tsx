import { blogPostTranslations } from "@/data/blogPostTranslations";
import { useParams, Navigate, Link } from "react-router-dom";
import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { CTAButton } from "@/components/common/CTAButton";
import { FooterCTA } from "@/components/sections/FooterCTA";
import type { BlogBlock } from "@/data/blogPosts";
import { useLocalizedBlogPost } from "@/data/useLocalizedBlogPost";
import { useI18n } from "@/i18n/I18nProvider";

function formatDate(iso: string, lang: string) {
  return new Date(iso).toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric" });
}

// Short, honest "about the company" blurb shown at the end of every post — gives every
// article a consistent Azamgarh/Purvanchal entity signal (useful for local SEO and for AI
// answer engines checking brand/location consistency) without editing each post's body.
const AUTHOR_BLURB: Record<string, { text: string; cta: string }> = {
  en: {
    text: "EduErpee Technology Private Limited is headquartered in Azamgarh (Purvanchal, Uttar Pradesh), building ERP software, custom development and AI solutions for clients on-site locally and remotely across India, the USA and the EU.",
    cta: "See where we work →",
  },
  hi: {
    text: "EduErpee Technology Private Limited का मुख्यालय आज़मगढ़ (पूर्वांचल, उत्तर प्रदेश) में है — यह ERP सॉफ्टवेयर, कस्टम डेवलपमेंट और AI सॉल्यूशंस क्लाइंट्स को लोकल ऑन-साइट और भारत, USA व EU में रिमोट, दोनों तरह से उपलब्ध कराता है।",
    cta: "हम कहां काम करते हैं, देखें →",
  },
};

function BlockRenderer({ block, lang }: { block: BlogBlock; lang: string }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 className="mt-10 font-display text-xl font-semibold text-ink-900 dark:text-mist-100 first:mt-0">
          {block.text}
        </h2>
      );
    case "subheading":
      return (
        <h3 className="mt-7 font-display text-[15px] font-semibold text-ink-900 dark:text-mist-100">
          {block.text}
        </h3>
      );
    case "paragraph":
      return (
        <p className="mt-4 text-[14.5px] leading-relaxed text-ink-500 dark:text-mist-200/70">
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul className="mt-4 space-y-2">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink-600 dark:text-mist-200/75">
              <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "flow":
      return (
        <p className="mt-5 rounded-md border border-ink-900/10 dark:border-white/10 bg-ink-900/[0.03] dark:bg-white/[0.04] px-4 py-3 font-mono text-[12.5px] leading-relaxed text-ink-700 dark:text-mist-200/80">
          {block.text}
        </p>
      );
    case "note":
      return (
        <div className="mt-5 rounded-lg border-l-4 border-brand-orange bg-brand-orange/5 px-4 py-3">
          <p className="text-[12.5px] font-semibold text-brand-orange">{block.label}</p>
          <p className="mt-1 text-[13.5px] italic leading-relaxed text-ink-700 dark:text-mist-200/80">{block.text}</p>
        </div>
      );
    case "table":
      return (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[13.5px]">
            <thead>
              <tr>
                {block.rows[0].map((h) => (
                  <th key={h} className="border-b border-ink-900/15 dark:border-white/15 px-3 py-2 font-semibold text-ink-800 dark:text-mist-100">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.slice(1).map((row) => (
                <tr key={row[0]}>
                  {row.map((c, i) => (
                    <td key={i} className="border-b border-ink-900/10 dark:border-white/10 px-3 py-2 text-ink-600 dark:text-mist-200/75">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "sources":
      return (
        <div className="mt-8 border-t border-ink-900/10 dark:border-white/10 pt-6">
          <p className="text-[12.5px] font-semibold text-ink-700 dark:text-mist-200/80">Sources</p>
          <ul className="mt-2 space-y-1.5">
            {block.items.map((src) => (
              <li key={src.href}>
                <a
                  href={src.href}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-[13px] text-brand-orange hover:underline"
                >
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      );
    case "links":
      return (
        <div className="mt-6 flex flex-wrap gap-2 border-t border-ink-900/10 dark:border-white/10 pt-6">
          {block.items.map((link) => (
            <Link
              key={link.href}
              to={`/${lang}${link.href}`}
              className="rounded-md bg-ink-900/5 dark:bg-white/8 px-3 py-1.5 text-[12.5px] font-medium text-ink-700 dark:text-mist-200/80 hover:bg-brand-orange/10 hover:text-brand-orange transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      );
  }
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const { lang } = useI18n();
  const post = useLocalizedBlogPost(slug);

  if (!post) return <Navigate to={`/${lang}/404`} replace />;

  return (
    <>
      <SEO
        title={lang === "en" ? post.seoTitle ?? post.title : post.title}
        description={post.description}
        path={`/blog/${post.slug}`}
        localizedIn={["en", ...Object.keys(blogPostTranslations[post.slug] ?? {})]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: "https://www.eduerpee.com/og-image.png",
          datePublished: post.date,
          author: { "@type": "Organization", name: post.author },
          publisher: { "@type": "Organization", name: "EduErpee Technology Private Limited", url: "https://www.eduerpee.com", logo: "https://www.eduerpee.com/logo.png" },
          mainEntityOfPage: `https://www.eduerpee.com/${lang}/blog/${post.slug}`,
        }}
      />
      <PageHero eyebrow={post.category} title={post.title} description={post.description} />
      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <div className="flex items-center gap-2 text-[12.5px] text-ink-500 dark:text-mist-200/55">
              <span>{post.author}</span>
              <span>·</span>
              <span>{formatDate(post.date, lang)}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <div className="mt-2">
              {post.body.map((block, i) => (
                <BlockRenderer key={i} block={block} lang={lang} />
              ))}
            </div>
            <div className="mt-10 rounded-lg border border-ink-900/10 dark:border-white/10 bg-mist-100/60 dark:bg-navy-900/30 p-5">
              <p className="text-[13px] leading-relaxed text-ink-600 dark:text-mist-200/75">
                {(AUTHOR_BLURB[lang] ?? AUTHOR_BLURB.en).text}{" "}
                <Link to={`/${lang}/locations`} className="font-medium text-brand-orange hover:underline">
                  {(AUTHOR_BLURB[lang] ?? AUTHOR_BLURB.en).cta}
                </Link>
              </p>
            </div>

            <div className="mt-6 border-t border-ink-900/10 dark:border-white/10 pt-6">
              <Link
                to={`/${lang}/blog`}
                className="text-[12.5px] text-ink-500 dark:text-mist-200/60 hover:text-brand-orange"
              >
                ← Back to all articles
              </Link>
            </div>
          </article>

          <aside className="rounded-lg border border-ink-900/10 dark:border-white/10 p-6 h-fit">
            <h3 className="font-display text-[15px] font-semibold text-ink-900 dark:text-mist-100">
              Ready to Build a Smarter Business?
            </h3>
            <p className="mt-2 text-[13px] text-ink-500 dark:text-mist-200/70">
              Let's discuss your business requirements and build a solution designed around your workflow.
            </p>
            <CTAButton href={`/${lang}/contact`} className="mt-5 w-full justify-center">
              Book Free Demo
            </CTAButton>
          </aside>
        </Container>
      </section>
      <FooterCTA />
    </>
  );
}
