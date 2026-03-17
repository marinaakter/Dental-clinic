import { Quote, Star } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { DESIGN_TOKENS } from "@/constants/design";
import type { TestimonialItem } from "@/types/content";

interface TestimonialsSectionProps {
  items: TestimonialItem[];
}

export function TestimonialsSection({ items }: TestimonialsSectionProps) {
  return (
    <section className="py-section" id="testimonials">
      <Container>
        <SectionHeading
          description="Patient trust is built through outcomes, clarity, and how people feel throughout every appointment."
          eyebrow="Testimonials"
          title="The experience is as memorable as the clinical result."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <article className={DESIGN_TOKENS.card} key={item.name}>
              <div className="p-7">
                <Quote className="h-10 w-10 text-primary/30" />
                <div className="mt-6 flex items-center gap-1 text-accent">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star className="h-4 w-4 fill-current" key={`${item.name}-${index}`} />
                  ))}
                </div>
                <p className="mt-6 text-lg leading-8 text-secondary">{item.quote}</p>
                <div className="mt-8 border-t border-line pt-5">
                  <p className="font-bold text-secondary">{item.name}</p>
                  <p className="mt-1 text-sm uppercase tracking-[0.16em] text-muted">
                    {item.treatment}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
