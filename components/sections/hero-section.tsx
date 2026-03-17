import { ArrowUpRight, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { HeroContent } from "@/types/content";

interface HeroSectionProps {
  content: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="overflow-hidden bg-hero-grid pb-12 pt-12 sm:pb-16 sm:pt-16 lg:pb-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-pill border border-accent/30 bg-white/80 px-4 py-2 text-sm font-semibold text-secondary shadow-soft">
              <Star className="h-4 w-4 fill-accent text-accent" />
              {content.eyebrow}
            </span>
            <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[0.95] text-secondary sm:text-6xl lg:text-7xl">
              {content.title}{" "}
              <span className="text-primary">{content.highlightedText}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg leading-8 text-muted sm:text-xl">
              {content.description}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href={content.primaryCta.href}>{content.primaryCta.label}</Button>
              <Button href={content.secondaryCta.href} variant="outline">
                {content.secondaryCta.label}
              </Button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {content.metrics.map((metric) => (
                <div
                  className="rounded-xl border border-white/80 bg-white/85 p-5 shadow-card backdrop-blur"
                  key={metric.label}
                >
                  <p className="text-3xl font-extrabold text-secondary">{metric.value}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.16em] text-muted">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-x-8 top-10 -z-10 h-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="rounded-[2rem] border border-white/80 bg-white/90 p-5 shadow-card backdrop-blur-sm sm:p-7">
              <div className="rounded-[1.75rem] bg-secondary p-8 text-secondary-foreground">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary-foreground/70">
                      Signature Care
                    </p>
                    <p className="mt-4 font-serif text-4xl leading-none">
                      Smile design
                      <br />
                      consultation
                    </p>
                  </div>
                  <div className="rounded-full bg-white/10 p-3">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-white/10 p-5">
                    <p className="text-sm uppercase tracking-[0.18em] text-secondary-foreground/70">
                      Digital analysis
                    </p>
                    <p className="mt-2 text-lg font-semibold">3D-guided planning and imaging</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-5">
                    <p className="text-sm uppercase tracking-[0.18em] text-secondary-foreground/70">
                      Comfort first
                    </p>
                    <p className="mt-2 text-lg font-semibold">Quiet suites and patient-led pacing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
