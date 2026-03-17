"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/types/content";

interface NavbarProps {
  logoName: string;
  links: NavLink[];
}

export function Navbar({ logoName, links }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-background/80 backdrop-blur-xl">
      <Container className="flex min-h-20 items-center justify-between gap-6">
        <Link href="/" onClick={() => setIsOpen(false)}>
          <Logo name={logoName} />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              className="text-sm font-semibold text-secondary transition hover:text-primary"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="#contact" variant="primary">
            Book Visit
          </Button>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-secondary shadow-soft lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          type="button"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <div
        className={cn(
          "overflow-hidden border-t border-line/70 bg-surface transition-[max-height,opacity] duration-300 lg:hidden",
          isOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        )}
        id="mobile-navigation"
      >
        <Container className="flex flex-col gap-4 py-5">
          {links.map((link) => (
            <a
              className="text-base font-semibold text-secondary"
              href={link.href}
              key={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button className="w-full sm:w-auto" href="#contact">
            Book Visit
          </Button>
        </Container>
      </div>
    </header>
  );
}
