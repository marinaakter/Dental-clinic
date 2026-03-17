import {
  Clock3,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
  SmilePlus,
  Sparkles,
  Stethoscope,
  Syringe,
  Trophy,
  WandSparkles
} from "lucide-react";

import type {
  AboutContent,
  ClinicMeta,
  ContactContent,
  CtaContent,
  DoctorItem,
  FaqItem,
  FeatureItem,
  FooterLinkGroup,
  HeroContent,
  NavLink,
  ServiceItem,
  TestimonialItem,
  TopBarContent
} from "@/types/content";

export const clinicMetadata: ClinicMeta = {
  name: "Lumineer Dental Studio",
  tagline: "Precision dentistry with five-star comfort.",
  description:
    "Lumineer Dental Studio delivers premium preventive, cosmetic, and restorative dental care in a calm, hospitality-driven environment.",
  location: "1280 Harbor Avenue, Suite 240, San Diego, CA 92101",
  city: "San Diego",
  region: "CA",
  postalCode: "92101",
  country: "US",
  phone: "(619) 555-0148",
  email: "care@lumineerdental.com",
  hours: "Mon - Sat: 8:00 AM - 7:00 PM",
  websiteUrl: "https://www.lumineerdental.com",
  ogImage: "/opengraph-image",
  priceRange: "$$$"
};

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" }
];

export const topBarContent: TopBarContent = {
  announcement: "Now welcoming new patients with same-week appointments.",
  items: [
    { label: "Phone", value: clinicMetadata.phone, href: "tel:+16195550148" },
    { label: "Email", value: clinicMetadata.email, href: "mailto:care@lumineerdental.com" },
    { label: "Hours", value: clinicMetadata.hours }
  ]
};

export const heroContent: HeroContent = {
  eyebrow: "Boutique Dental Care",
  title: "A confident smile begins with",
  highlightedText: "exceptional clinical detail",
  description:
    "From preventive checkups to advanced cosmetic dentistry, we blend modern technology, clear communication, and spa-level comfort into every visit.",
  primaryCta: { label: "Book Appointment", href: "#contact" },
  secondaryCta: { label: "Explore Services", href: "#services" },
  metrics: [
    { value: "4.9/5", label: "average patient rating" },
    { value: "12+", label: "years of specialist experience" },
    { value: "3k+", label: "healthy smiles transformed" }
  ]
};

export const services: ServiceItem[] = [
  {
    title: "Preventive Dentistry",
    description: "Routine exams, digital diagnostics, and hygiene plans tailored for long-term oral health.",
    icon: ShieldCheck,
    href: "#contact"
  },
  {
    title: "Cosmetic Smile Design",
    description: "Whitening, veneers, and alignment enhancements shaped around your features and goals.",
    icon: Sparkles,
    href: "#contact"
  },
  {
    title: "Restorative Care",
    description: "Precision crowns, bridges, and implants that restore strength, function, and confidence.",
    icon: Stethoscope,
    href: "#contact"
  },
  {
    title: "Gentle Sedation Options",
    description: "Supportive care pathways for anxious patients who want a calmer and more relaxed visit.",
    icon: Syringe,
    href: "#contact"
  }
];

export const features: FeatureItem[] = [
  {
    title: "Advanced Digital Workflow",
    description: "3D diagnostics and precision planning reduce guesswork and improve treatment comfort.",
    icon: WandSparkles
  },
  {
    title: "Hospitality-Level Experience",
    description: "Warm welcomes, transparent consultations, and a serene space designed to lower anxiety.",
    icon: SmilePlus
  },
  {
    title: "Award-Winning Care Team",
    description: "Our clinicians combine specialist-level training with a deeply patient-centered approach.",
    icon: Trophy
  }
];

export const aboutContent: AboutContent = {
  eyebrow: "About The Clinic",
  title: "Healthcare precision with a refined, human touch.",
  description:
    "We designed Lumineer Dental Studio for patients who value both excellent dentistry and an elevated care experience. Every workflow is built to be efficient, transparent, and reassuring.",
  highlights: [
    "Personalized treatment roadmaps with clear financial guidance",
    "A modern sterilization and safety-first clinical protocol",
    "Private consultation rooms and comfort-focused treatment suites"
  ],
  stats: [
    { value: "98%", label: "patient retention rate" },
    { value: "25 min", label: "average wait time or less" }
  ]
};

export const doctors: DoctorItem[] = [
  {
    name: "Dr. Elena Marlowe",
    role: "Lead Cosmetic Dentist",
    bio: "Focuses on minimally invasive cosmetic transformations and natural-looking smile harmonization.",
    specialties: ["Veneers", "Smile Makeovers", "Teeth Whitening"]
  },
  {
    name: "Dr. Adrian Chen",
    role: "Restorative & Implant Dentist",
    bio: "Combines digital precision with restorative expertise to rebuild function and confidence.",
    specialties: ["Implants", "Crowns", "Full Mouth Rehabilitation"]
  },
  {
    name: "Dr. Sara Hollis",
    role: "Family & Preventive Dentist",
    bio: "Known for calm chairside care, prevention-first planning, and patient education.",
    specialties: ["Family Care", "Preventive Dentistry", "Sedation Support"]
  }
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Amelia R.",
    treatment: "Porcelain veneers",
    quote:
      "The entire experience felt thoughtful and genuinely premium. My smile looks natural, bright, and completely like me.",
    rating: 5
  },
  {
    name: "Marcus T.",
    treatment: "Implant restoration",
    quote:
      "They explained every step clearly, kept me comfortable, and delivered a result that feels strong and seamless.",
    rating: 5
  },
  {
    name: "Priya S.",
    treatment: "Routine family care",
    quote:
      "This is the first clinic where regular visits feel easy. The team is warm, organized, and incredibly thorough.",
    rating: 5
  }
];

export const ctaContent: CtaContent = {
  eyebrow: "Reserve Your Visit",
  title: "Ready for a calmer, more confident dental experience?",
  description:
    "Schedule your consultation and we’ll help you plan the right preventive, cosmetic, or restorative path with full transparency.",
  primaryAction: { label: "Request Consultation", href: "#contact" },
  secondaryAction: { label: "Call The Clinic", href: "tel:+16195550148" }
};

export const faqs: FaqItem[] = [
  {
    question: "Do you accept new patients and offer consultations?",
    answer:
      "Yes. We welcome new patients and offer consultation-first visits so you can review concerns, options, and timing before starting treatment."
  },
  {
    question: "What if I feel nervous about dental appointments?",
    answer:
      "Our team is experienced in anxiety-sensitive care and offers a slower paced approach, comfort amenities, and sedation support when appropriate."
  },
  {
    question: "Do you provide cosmetic and restorative treatments in-house?",
    answer:
      "Yes. We provide preventive, cosmetic, and restorative dentistry under one roof, including whitening, veneers, crowns, implants, and smile rehabilitation."
  },
  {
    question: "Can I book an appointment online?",
    answer:
      "You can request an appointment through the contact section, and our team will confirm your preferred time window promptly."
  }
];

export const contactContent: ContactContent = {
  eyebrow: "Contact Us",
  title: "Let’s plan your next visit.",
  description:
    "Reach out for appointments, treatment questions, or second opinions. We reply quickly and keep every step clear.",
  formIntro: "Tell us what you need and your preferred timing. We’ll follow up with the next available options."
};

export const contactHighlights = [
  { label: "Location", value: clinicMetadata.location, icon: MapPin },
  { label: "Phone", value: clinicMetadata.phone, icon: PhoneCall },
  { label: "Email", value: clinicMetadata.email, icon: Mail },
  { label: "Hours", value: clinicMetadata.hours, icon: Clock3 }
];

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Explore",
    links: navLinks
  },
  {
    title: "Services",
    links: [
      { label: "Preventive Care", href: "#services" },
      { label: "Cosmetic Dentistry", href: "#services" },
      { label: "Restorative Care", href: "#services" }
    ]
  }
];
