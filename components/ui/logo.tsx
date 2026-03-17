import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

interface LogoProps {
  name: string;
  className?: string;
}

export function Logo({ name, className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground shadow-soft">
        <Sparkles className="h-5 w-5" />
      </div>
      <div>
        <p className="font-serif text-2xl leading-none text-secondary">{name}</p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-muted">
          Premium Dental Studio
        </p>
      </div>
    </div>
  );
}
