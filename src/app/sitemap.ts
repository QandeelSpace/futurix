import type { MetadataRoute } from "next";
import { services } from "@/lib/capabilities";
export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.NEXT_PUBLIC_CONTENT_APPROVED !== "true") return [];
  const base = "https://futurixgroup.com";
  const paths = ["", "/about", "/services", "/capabilities", "/teams", "/technology", "/partnerships", "/industries", "/contact", ...services.map(s => `/services/${s.slug}`)];
  return paths.map(path => ({ url: base + path, changeFrequency: "monthly", priority: path === "" ? 1 : .7 }));
}
