import type { MetadataRoute } from "next";
import { nav } from "@/lib/studio";
import { origin } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return origin ? nav.map(([href]) => ({ url: origin + href })) : [];
}
