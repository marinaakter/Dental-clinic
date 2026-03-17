import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface ClinicMeta {
  name: string;
  tagline: string;
  description: string;
  location: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  phone: string;
  email: string;
  hours: string;
  websiteUrl: string;
  ogImage: string;
  priceRange: string;
}

export interface TopBarContent {
  announcement: string;
  items: Array<{
    label: string;
    value: string;
    href?: string;
  }>;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  highlightedText: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  metrics: HeroMetric[];
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  stats: HeroMetric[];
}

export interface DoctorItem {
  name: string;
  role: string;
  bio: string;
  specialties: string[];
}

export interface TestimonialItem {
  name: string;
  treatment: string;
  quote: string;
  rating: number;
}

export interface CtaContent {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: {
    label: string;
    href: string;
  };
  secondaryAction: {
    label: string;
    href: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  description: string;
  formIntro: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}
