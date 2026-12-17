import type { MetadataRoute } from "next";

// Crawling is allowed on purpose: link-preview bots (WhatsApp, Telegram) must fetch the page,
// and search engines must see the noindex meta tag + X-Robots-Tag header to drop it.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
