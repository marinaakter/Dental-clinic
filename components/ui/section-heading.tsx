import { DESIGN_TOKENS } from "@/constants/design";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <span className={DESIGN_TOKENS.eyebrow}>{eyebrow}</span>
      <h2 className={cn("mt-5 text-balance", DESIGN_TOKENS.sectionTitle)}>{title}</h2>
      {description ? (
        <p className={cn("mt-5 text-balance", DESIGN_TOKENS.sectionBody)}>{description}</p>
      ) : null}
    </div>
  );
}
