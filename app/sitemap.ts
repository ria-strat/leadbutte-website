import type { MetadataRoute } from "next";
import { site } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/why", "/program", "/apply", "/partner", "/impact", "/about", "/events", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date()
  }));
}
