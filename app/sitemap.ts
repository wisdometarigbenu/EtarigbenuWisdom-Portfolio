import { paths, base } from "@/content/routes";
export const dynamic = "force-static";
export default function sitemap() {
  return Object.keys(paths)
    .filter((p) => !p.endsWith("/preview"))
    .map((p) => ({ url: base + "/" + (p ? p + "/" : "") }));
}
