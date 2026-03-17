import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { DESIGN_TOKENS } from "@/constants/design";
import type { ServiceItem } from "@/types/content";

interface ServicesSectionProps {
  items: ServiceItem[];
}

export function ServicesSection({ items }: ServicesSectionProps) {
  return (
    <section className="py-section" id="services">
      <Container>
        <SectionHeading
          description="Comprehensive dentistry, delivered with premium materials, efficient workflows, and an uncompromising focus on patient comfort."
          eyebrow="Services"
          title="Modern treatment options that stay personal."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {items.map((service) => {
            const Icon = service.icon;

            return (
              <article className={DESIGN_TOKENS.card} key={service.title}>
                <div className="p-7">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-secondary">{service.title}</h3>
                  <p className="mt-4 leading-7 text-muted">{service.description}</p>
                  <a
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                    href={service.href}
                  >
                    Learn more <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
