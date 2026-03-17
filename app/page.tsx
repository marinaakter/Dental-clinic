import Script from "next/script";
import type { Metadata } from "next";

import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CtaSection } from "@/components/sections/cta-section";
import { DoctorsSection } from "@/components/sections/doctors-section";
import { FaqSection } from "@/components/sections/faq-section";
import { Footer } from "@/components/sections/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { Navbar } from "@/components/ui/navbar";
import { TopBar } from "@/components/ui/top-bar";
import {
  aboutContent,
  clinicMetadata,
  contactContent,
  contactHighlights,
  ctaContent,
  doctors,
  faqs,
  features,
  footerLinkGroups,
  heroContent,
  navLinks,
  services,
  testimonials,
  topBarContent
} from "@/data/site";
import { createPageMetadata, dentalClinicSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: `Premium Dental Clinic in ${clinicMetadata.city}`,
  description:
    "Explore premium preventive, cosmetic, and restorative dentistry at Lumineer Dental Studio in San Diego, with modern technology, experienced dentists, and patient-first care.",
  path: "/"
});

export default function HomePage() {
  return (
    <main id="main-content">
      <Script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dentalClinicSchema)
        }}
        id="dental-clinic-schema"
        type="application/ld+json"
      />
      <TopBar content={topBarContent} />
      <Navbar links={navLinks} logoName={clinicMetadata.name} />
      <HeroSection content={heroContent} />
      <ServicesSection items={services} />
      <WhyChooseUsSection items={features} />
      <AboutSection content={aboutContent} />
      <DoctorsSection doctors={doctors} />
      <TestimonialsSection items={testimonials} />
      <CtaSection content={ctaContent} />
      <FaqSection items={faqs} />
      <ContactSection content={contactContent} highlights={contactHighlights} />
      <Footer clinic={clinicMetadata} groups={footerLinkGroups} />
    </main>
  );
}
