import { Container } from "@/components/ui/container";
import type { TopBarContent } from "@/types/content";

interface TopBarProps {
  content: TopBarContent;
}

export function TopBar({ content }: TopBarProps) {
  const tickerItems = [
    { label: content.announcement },
    ...content.items.map((item) => ({
      label: `${item.label}: ${item.value}`,
      href: item.href
    }))
  ];

  return (
    <div className="border-b border-line/70 bg-secondary text-secondary-foreground">
      <Container className="py-3">
        <div className="ticker-mask overflow-hidden">
          <div aria-label="Clinic announcements and contact information" className="ticker-track">
            {[0, 1].map((duplicateIndex) => (
              <div
                aria-hidden={duplicateIndex === 1}
                className="ticker-segment"
                key={duplicateIndex}
              >
                {tickerItems.map((item) => (
                  <div
                    className="inline-flex items-center gap-4 whitespace-nowrap text-sm font-medium tracking-[0.01em] text-secondary-foreground/88"
                    key={`${duplicateIndex}-${item.label}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {item.href ? (
                      <a className="transition hover:text-white" href={item.href}>
                        {item.label}
                      </a>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
