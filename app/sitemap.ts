import type { MetadataRoute } from "next";
import { canonicalUrl, staging } from "@/lib/site-metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (staging) return [];
  return ["/", "/music/", "/tour/", "/about/", "/dialogxe/", "/contact/"]
    .map((path) => ({ url: canonicalUrl(path) }));
}
