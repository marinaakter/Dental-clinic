"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/content";

interface FaqSectionProps {
  items: FaqItem[];
}

export function FaqSection({ items }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-section" id="faq">
      <Container>
        <SectionHeading
          align="center"
          description="Helpful answers for new and returning patients planning their care."
          eyebrow="FAQ"
          title="Questions we hear often."
        />
        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                className="rounded-xl border border-line bg-surface shadow-soft"
                key={item.question}
              >
                <button
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  type="button"
                >
                  <span className="text-lg font-semibold text-secondary">{item.question}</span>
                  <ChevronDown
                    className={cn("h-5 w-5 shrink-0 text-primary transition", isOpen && "rotate-180")}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-7 text-muted">{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
