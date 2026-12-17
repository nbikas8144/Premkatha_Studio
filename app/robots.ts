import type { MetadataRoute } from "next";
import { origin, canIndex } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return canIndex
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: origin + "/sitemap.xml" }
    : { rules: { userAgent: "*", disallow: "/" } };
}
