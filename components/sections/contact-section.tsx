import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ContactContent } from "@/types/content";
import type { LucideIcon } from "lucide-react";

interface ContactHighlight {
  label: string;
  value: string;
  icon: LucideIcon;
}

interface ContactSectionProps {
  content: ContactContent;
  highlights: ContactHighlight[];
}

export function ContactSection({ content, highlights }: ContactSectionProps) {
  return (
    <section className="py-section" id="contact">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <SectionHeading
              description={content.description}
              eyebrow={content.eyebrow}
              title={content.title}
            />
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{content.formIntro}</p>
            <div className="mt-8 space-y-4">
              {highlights.map((highlight) => {
                const Icon = highlight.icon;

                return (
                  <div
                    className="flex items-center gap-4 rounded-xl border border-line bg-surface p-4 shadow-soft"
                    key={highlight.label}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                        {highlight.label}
                      </p>
                      <p className="mt-1 font-semibold text-secondary">{highlight.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[2rem] border border-line bg-surface p-6 shadow-card sm:p-8">
            <form action="#" className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-secondary">First name</span>
                  <input
                    className="min-h-12 rounded-lg border border-line bg-background px-4 text-secondary outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    name="firstName"
                    placeholder="Ava"
                    type="text"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-secondary">Last name</span>
                  <input
                    className="min-h-12 rounded-lg border border-line bg-background px-4 text-secondary outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    name="lastName"
                    placeholder="Martinez"
                    type="text"
                  />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-secondary">Phone</span>
                  <input
                    className="min-h-12 rounded-lg border border-line bg-background px-4 text-secondary outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    name="phone"
                    placeholder="(555) 555-0123"
                    type="tel"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-secondary">Email</span>
                  <input
                    className="min-h-12 rounded-lg border border-line bg-background px-4 text-secondary outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    name="email"
                    placeholder="you@example.com"
                    type="email"
                  />
                </label>
              </div>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-secondary">Treatment interest</span>
                <input
                  className="min-h-12 rounded-lg border border-line bg-background px-4 text-secondary outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  name="interest"
                  placeholder="Cosmetic dentistry, checkup, implants..."
                  type="text"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-secondary">Message</span>
                <textarea
                  className="min-h-32 rounded-lg border border-line bg-background px-4 py-3 text-secondary outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  name="message"
                  placeholder="Share your goals, symptoms, or preferred appointment times."
                />
              </label>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-6 text-muted">
                  This form is presentation-ready and can be connected later to a server action, CRM, or API.
                </p>
                <Button type="submit">Send Request</Button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
