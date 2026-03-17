import type { MetadataRoute } from "next";

import { clinicMetadata } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: clinicMetadata.websiteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1
    }
  ];
}
