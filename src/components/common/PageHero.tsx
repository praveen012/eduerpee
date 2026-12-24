import type { ReactNode } from "react";
import { Container } from "@/components/common/Container";
import { HeroBackdrop } from "@/components/common/HeroBackdrop";

export function PageHero({
  eyebrow,
  title,
  description,
  icon,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  icon?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <HeroBackdrop />
      <Container className="relative">
        {icon && (
          <span
            className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange"
          >
            {icon}
          </span>
        )}
        <span className="inline-flex items-center gap-2 rounded-full border border-ink-900/8 bg-white/80 px-3.5 py-1.5 text-[13px] font-medium text-ink-700 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-brand-orange" />
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-2xl font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-navy-950">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-700">{description}</p>
        )}
      </Container>
    </section>
  );
}
