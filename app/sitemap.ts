import type { MetadataRoute } from "next";

const PAGES = [
  "",
  "/services/b2b-marketing-partner",
  "/services/agency-ops",
  "/services/crm-automation",
  "/services/website-design",
  "/agent-ready",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `https://tygrowth.com${path}` }));
}
