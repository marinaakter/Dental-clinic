import { Container } from "@/components/ui/container";
import type { ClinicMeta, FooterLinkGroup } from "@/types/content";

interface FooterProps {
  clinic: ClinicMeta;
  groups: FooterLinkGroup[];
}

export function Footer({ clinic, groups }: FooterProps) {
  return (
    <footer className="border-t border-line/70 bg-secondary py-16 text-secondary-foreground">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr_0.75fr]">
          <div className="max-w-md">
            <p className="font-serif text-3xl">{clinic.name}</p>
            <p className="mt-4 text-secondary-foreground/78">{clinic.description}</p>
            <address className="mt-6 not-italic text-sm uppercase tracking-[0.16em] text-secondary-foreground/60">
              {clinic.location}
            </address>
          </div>
          {groups.map((group) => (
            <nav aria-label={group.title} key={group.title}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary-foreground/60">
                {group.title}
              </p>
              <div className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <a
                    className="block text-secondary-foreground/82 transition hover:text-white"
                    href={link.href}
                    key={`${group.title}-${link.label}`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
          ))}
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-secondary-foreground/60">
          <p>
            © 2026 {clinic.name}. Crafted for scalable growth, future integrations, and premium
            patient experience.
          </p>
        </div>
      </Container>
    </footer>
  );
}
