import { indexable, base } from "@/content/routes";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: indexable
      ? { userAgent: "*", allow: "/", disallow: ["/api/", "/pixelslim/"] }
      : { userAgent: "*", disallow: "/" },
    sitemap: base + "/sitemap.xml",
  };
}
