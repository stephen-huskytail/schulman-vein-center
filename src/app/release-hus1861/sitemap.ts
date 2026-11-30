import type { MetadataRoute } from "next";
import currentSitemap from "@/app/sitemap";
import { scheduledBulgingVeins as post } from "@/lib/scheduled-bulging-veins";

export const dynamic = "force-static";

// Preserve every existing entry; insert the approved new article before the old blog entries.
export default function sitemap(): MetadataRoute.Sitemap {
  const entries = currentSitemap();
  const index = entries.findIndex((entry) => new URL(entry.url).pathname.startsWith("/blog/"));
  entries.splice(index < 0 ? entries.length : index, 0, {
    url: `https://www.schulmanveincenter.com/blog/${post.slug}`,
    lastModified: new Date(post.publishAt),
    changeFrequency: "monthly",
    priority: 0.7,
  });
  return entries;
}
