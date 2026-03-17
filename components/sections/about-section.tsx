import { CheckCircle2 } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { DESIGN_TOKENS } from "@/constants/design";
import type { AboutContent } from "@/types/content";

interface AboutSectionProps {
  content: AboutContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section className="py-section" id="about">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="rounded-[2rem] border border-line/70 bg-secondary p-8 text-secondary-foreground shadow-card sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary-foreground/70">
              Clinic Philosophy
            </p>
            <p className="mt-5 font-serif text-4xl leading-tight">
              Intelligent planning, calm treatment rooms, and relationships built on trust.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {content.stats.map((stat) => (
                <div className="rounded-xl bg-white/10 p-5" key={stat.label}>
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.16em] text-secondary-foreground/70">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              description={content.description}
              eyebrow={content.eyebrow}
              title={content.title}
            />
            <div className="mt-8 space-y-4">
              {content.highlights.map((highlight) => (
                <div className={DESIGN_TOKENS.mutedCard} key={highlight}>
                  <div className="flex gap-4 p-5">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-success" />
                    <p className="leading-7 text-secondary">{highlight}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
