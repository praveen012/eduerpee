import { Mail } from "lucide-react";
import { SEO } from "@/components/common/SEO";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { CTAButton } from "@/components/common/CTAButton";
import { useI18n } from "@/i18n/I18nProvider";
import { useLocalizedSeo } from "@/data/useLocalizedSeo";

const APPLY_EMAIL = "support@eduerpee.com";
const POSTED = "2026-12-31";

interface Vacancy {
  slug: string;
  title: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

// Open roles. Edit this list to add or remove vacancies; the page and the
// JobPosting structured data are both built from it.
const vacancies: Vacancy[] = [
  {
    slug: "business-development-manager",
    title: "Business Development Manager (BDM)",
    summary:
      "Find and win new clients for our school, hospital, pharmacy, ERP, website and AI solutions, and grow relationships with the schools, clinics and businesses we already work with.",
    responsibilities: [
      "Generate leads through calls, meetings, referrals and local networking, and qualify them",
      "Present our software and services to school owners, doctors, chemists and business owners, and arrange demos with the team",
      "Understand each client's need and prepare proposals and quotations with the team",
      "Follow up until a decision is made, and hand over smoothly for setup",
      "Keep lead and follow-up records up to date and share regular progress reports",
      "Build partnerships and referral relationships in the local market",
    ],
    requirements: [
      "2 or more years of experience in business development or B2B sales, preferably in IT, software or services",
      "Good communication skills, both spoken and written",
      "Confident in meeting clients, presenting and negotiating",
      "Ability to plan your own work, follow up consistently and meet deadlines",
      "Comfortable with basic computer tools such as email, spreadsheets and documents",
    ],
  },
  {
    slug: "sales-executive",
    title: "Sales Executive",
    summary:
      "Handle incoming enquiries and outbound leads for our software and website services, explain our solutions clearly and close sales with the support of the business development and technical teams.",
    responsibilities: [
      "Respond to enquiries from the website, phone and WhatsApp quickly and professionally",
      "Call and follow up with leads, understand their requirements and explain our solutions in simple words",
      "Schedule demos and meetings with the team and join them when needed",
      "Convert interested leads into customers and collect the details needed to start work",
      "Record every lead and follow-up accurately, and report your progress",
      "Keep in touch with existing customers for feedback and new requirements",
    ],
    requirements: [
      "2 or more years of experience in sales, preferably in IT, software or services",
      "Good communication skills, both spoken and written",
      "Confident on the phone and in person, with a polite and professional manner",
      "Ability to follow up patiently and keep accurate records",
      "Comfortable with basic computer tools such as email and spreadsheets",
    ],
  },
];

function applyHref(title: string) {
  const subject = encodeURIComponent(`Application: ${title}`);
  return `mailto:${APPLY_EMAIL}?subject=${subject}`;
}

export default function CareersPage() {
  const { lang } = useI18n();
  const seo = useLocalizedSeo("careers");
  const org = { "@type": "Organization", name: "EduErpee Technology Private Limited", url: "https://www.eduerpee.com" };
  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path="/careers"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Careers at EduErpee Technology",
            url: "https://www.eduerpee.com/en/careers",
            description: seo.description,
            isPartOf: org,
          },
          ...vacancies.map((v) => ({
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: v.title,
            description: `${v.summary} Responsibilities: ${v.responsibilities.join("; ")}. Requirements: ${v.requirements.join("; ")}.`,
            datePosted: POSTED,
            employmentType: "FULL_TIME",
            directApply: false,
            hiringOrganization: org,
            experienceRequirements: { "@type": "OccupationalExperienceRequirements", monthsOfExperience: 24 },
            jobLocation: {
              "@type": "Place",
              address: { "@type": "PostalAddress", addressLocality: "Azamgarh", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
            },
          })),
        ]}
      />
      <PageHero
        eyebrow="Careers"
        title="Build Your Career With EduErpee"
        description="We are hiring for two sales roles. Both need 2 or more years of experience and good communication skills."
      />
      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="text-center text-2xl font-semibold tracking-tight text-ink-900 dark:text-white">Open positions</h2>
          <div className="mx-auto mt-10 grid max-w-4xl gap-6">
            {vacancies.map((v) => (
              <article
                key={v.slug}
                id={v.slug}
                className="rounded-2xl border border-ink-900/10 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-white/5"
              >
                <h3 className="text-xl font-semibold tracking-tight text-ink-900 dark:text-white">{v.title}</h3>
                <p className="mt-1 text-[13px] text-ink-500 dark:text-mist-200/70">
                  Full time · Azamgarh, Uttar Pradesh · 2+ years of experience
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-ink-700 dark:text-mist-200/80">{v.summary}</p>
                <h4 className="mt-6 text-[15px] font-semibold text-ink-900 dark:text-white">What you will do</h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-ink-700 dark:text-mist-200/80">
                  {v.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <h4 className="mt-6 text-[15px] font-semibold text-ink-900 dark:text-white">What we are looking for</h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-ink-700 dark:text-mist-200/80">
                  {v.requirements.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <a
                  href={applyHref(v.title)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-dark"
                >
                  <Mail className="h-4 w-4" />
                  Apply by email
                </a>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-12 max-w-2xl text-center">
            <p className="text-[14px] text-ink-500 dark:text-mist-200/70">
              To apply, email your CV to {APPLY_EMAIL} with the job title in the subject line. Salary is discussed at the interview and depends on experience.
            </p>
            <CTAButton href={`/${lang}/contact`} variant="secondary" className="mt-6 mx-auto">
              Questions? Get in Touch
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  );
}
