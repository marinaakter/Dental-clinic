import type { MetadataRoute } from "next";

import { clinicMetadata } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/"
    },
    sitemap: `${clinicMetadata.websiteUrl}/sitemap.xml`,
    host: clinicMetadata.websiteUrl
  };
}
