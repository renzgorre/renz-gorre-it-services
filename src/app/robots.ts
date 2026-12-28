import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      {
        // Explicitly allow social & chat link-preview crawlers for cold emails, LinkedIn, Slack, and Messenger
        userAgent: ["Twitterbot", "facebookexternalhit", "LinkedInBot", "Slackbot"],
        allow: "/",
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
