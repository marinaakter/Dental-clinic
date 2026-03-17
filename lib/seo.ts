import type { Metadata } from "next";

import { clinicMetadata } from "@/data/site";

const siteName = clinicMetadata.name;
const siteUrl = clinicMetadata.websiteUrl;

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: `${siteName} | Premium Dental Clinic in ${clinicMetadata.city}`,
    template: `%s | ${siteName}`
  },
  description: clinicMetadata.description,
  alternates: {
    canonical: absoluteUrl("/")
  },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_US",
    url: absoluteUrl("/"),
    title: `${siteName} | Premium Dental Clinic in ${clinicMetadata.city}`,
    description: clinicMetadata.description,
    images: [
      {
        url: clinicMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteName} premium dental clinic`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Premium Dental Clinic in ${clinicMetadata.city}`,
    description: clinicMetadata.description,
    images: [clinicMetadata.ogImage]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  category: "healthcare"
};

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  description,
  path
}: PageMetadataInput): Metadata {
  const canonical = absoluteUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName,
      type: "website",
      images: [
        {
          url: clinicMetadata.ogImage,
          width: 1200,
          height: 630,
          alt: `${siteName} dental clinic open graph image`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [clinicMetadata.ogImage]
    }
  };
}

export const dentalClinicSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": absoluteUrl("/#dentist"),
  name: clinicMetadata.name,
  description: clinicMetadata.description,
  url: absoluteUrl("/"),
  image: absoluteUrl(clinicMetadata.ogImage),
  telephone: clinicMetadata.phone,
  email: clinicMetadata.email,
  priceRange: clinicMetadata.priceRange,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1280 Harbor Avenue, Suite 240",
    addressLocality: clinicMetadata.city,
    addressRegion: clinicMetadata.region,
    postalCode: clinicMetadata.postalCode,
    addressCountry: clinicMetadata.country
  },
  openingHours: "Mo-Sa 08:00-19:00"
};
