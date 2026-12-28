import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_CONFIG.url}/` },
    { url: `${SITE_CONFIG.url}/resort-websites` },
    { url: `${SITE_CONFIG.url}/agency-partners` },
  ];
}
