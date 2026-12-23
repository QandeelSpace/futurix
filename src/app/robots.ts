import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const approved = process.env.NEXT_PUBLIC_CONTENT_APPROVED === "true";
  return { rules: { userAgent: "*", allow: approved ? "/" : undefined, disallow: approved ? undefined : "/" }, sitemap: approved ? "https://futurixgroup.com/sitemap.xml" : undefined };
}
