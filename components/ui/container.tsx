import type { ReactNode } from "react";

import { DESIGN_TOKENS } from "@/constants/design";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return <div className={cn(DESIGN_TOKENS.layout.container, className)}>{children}</div>;
}
