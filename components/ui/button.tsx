import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline";

interface SharedButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

interface ButtonAsButtonProps extends SharedButtonProps {
  href?: never;
  type?: "button" | "submit" | "reset";
}

interface ButtonAsLinkProps extends SharedButtonProps {
  href: string;
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-soft hover:bg-primary/90 focus-visible:ring-primary/30 active:bg-primary/95",
  secondary:
    "bg-secondary text-secondary-foreground shadow-soft hover:bg-secondary/92 focus-visible:ring-secondary/25 active:bg-secondary/95",
  outline:
    "border border-line bg-surface text-secondary hover:border-primary/40 hover:bg-primary/5 focus-visible:ring-primary/20 active:bg-primary/10"
};

const baseClasses =
  "inline-flex min-h-12 items-center justify-center rounded-pill px-6 py-3 text-sm font-semibold tracking-[0.02em] transition duration-200 focus-visible:outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-45";

export function Button(props: ButtonProps) {
  const { children, variant = "primary", className } = props;
  const classes = cn(baseClasses, variantClasses[variant], className);

  if ("href" in props) {
    return (
      <Link className={classes} href={props.href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={props.type ?? "button"}>
      {children}
    </button>
  );
}
