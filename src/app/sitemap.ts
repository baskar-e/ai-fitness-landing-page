import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/terms", "/privacy", "/delete-account"].map(path => ({ url: new URL(path, siteUrl).href, priority: path === "/" ? 1 : 0.5 }));
}
