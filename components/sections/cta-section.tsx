import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { CtaContent } from "@/types/content";

interface CtaSectionProps {
  content: CtaContent;
}

export function CtaSection({ content }: CtaSectionProps) {
  return (
    <section className="py-section">
      <Container>
        <div className="overflow-hidden rounded-[2rem] bg-secondary px-6 py-10 text-secondary-foreground shadow-card sm:px-10 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-pill border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em]">
                {content.eyebrow}
              </span>
              <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">{content.title}</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-secondary-foreground/82">
                {content.description}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <Button href={content.primaryAction.href}>{content.primaryAction.label}</Button>
              <Button href={content.secondaryAction.href} variant="outline">
                {content.secondaryAction.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
