import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/caseStudies";

const LAST_UPDATED = new Date("2026-12-05");
export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, lastModified: LAST_UPDATED },
    { url: `${base}/case-studies`, lastModified: LAST_UPDATED },
    { url: `${base}/contact`, lastModified: LAST_UPDATED },
    ...caseStudies.map((c) => ({
      url: `${base}/case-studies/${c.slug}`,
      lastModified: LAST_UPDATED,
    })),
  ];
}
