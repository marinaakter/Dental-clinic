import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { DESIGN_TOKENS } from "@/constants/design";
import type { FeatureItem } from "@/types/content";

interface WhyChooseUsSectionProps {
  items: FeatureItem[];
}

export function WhyChooseUsSection({ items }: WhyChooseUsSectionProps) {
  return (
    <section className="py-section" id="why-us">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            description="Every detail is designed to help patients feel informed, relaxed, and confident in the quality of care they receive."
            eyebrow="Why Choose Us"
            title="Premium dentistry should feel clinically excellent and emotionally easy."
          />
          <div className="grid gap-5">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <article className={DESIGN_TOKENS.mutedCard} key={item.title}>
                  <div className="flex flex-col gap-5 p-6 sm:flex-row">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground shadow-soft">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-secondary">{item.title}</h3>
                      <p className="mt-3 leading-7 text-muted">{item.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
