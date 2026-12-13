import {
  articles,
  services,
  certificates,
  experience,
  education,
  person,
  github,
  skills,
} from "./profile";
import { projects, hasPreview } from "./projects";
import type { Metadata } from "next";
export const paths: Record<string, [string, string]> = {
  "": [
    person.name + " | " + person.title,
    person.intro + " Based in " + person.location + ".",
  ],
  about: [
    "About",
    "How " +
      person.name +
      " started programming and built a full-stack development practice.",
  ],
  projects: [
    "Projects",
    "Explore Vendora, PixelSlim, AfriPulse and commissioned websites by " +
      person.name +
      ".",
  ],
  skills: [
    "Skills & technologies",
    "Languages, frameworks, data tools and the projects that use them.",
  ],
  resume: [
    "Résumé",
    "Read and download the résumé of " +
      person.name +
      ", " +
      person.title +
      ".",
  ],
  contact: [
    "Contact",
    "Contact " +
      person.name +
      " about on-site and remote work, projects or collaborations.",
  ],
  privacy: [
    "Privacy",
    "How this portfolio handles messages, preferences and external websites.",
  ],
};
if (experience.length)
  paths.experience = [
    "Experience",
    "Internships in web development and data analysis.",
  ];
if (education.length)
  paths.education = [
    "Education",
    "Software Engineering at Admiralty University of Nigeria.",
  ];
if (certificates.length)
  paths.certifications = [
    "Certifications",
    "Python training and course credentials on Coursera.",
  ];
if (services.length)
  paths.services = [
    "Services",
    "Professional services and related software projects.",
  ];
if (articles.length)
  paths.articles = ["Articles", "Technical notes by " + person.name + "."];
for (const a of articles) paths["articles/" + a.slug] = [a.title, a.summary];
for (const p of projects) {
  paths["projects/" + p.slug] = [p.name, p.seo || p.summary];
  if (hasPreview(p))
    paths["projects/" + p.slug + "/preview"] = [
      p.name + " preview",
      "Interactive preview for " + p.name + ".",
    ];
}
export const base = (
  process.env.SITE_URL ||
  (process.env.VERCEL_ENV === "production" &&
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000")
).replace(/\/$/, "");
export const indexable =
  process.env.NODE_ENV === "production" &&
  (process.env.ALLOW_INDEXING === "true" ||
    (process.env.VERCEL_ENV === "production" &&
      process.env.ALLOW_INDEXING !== "false")) &&
  base.startsWith("https://") &&
  process.env.VERCEL_ENV !== "preview" &&
  process.env.STATIC_PREVIEW !== "1";
export function meta(key = ""): Metadata {
  const [label, description] = paths[key] || ["Page unavailable", ""];
  const title = key ? label + " | " + person.name : label;
  const url = base + "/" + (key ? key + "/" : "");
  const images = ["/share-" + (key.split("/")[1] || "profile") + ".png"];
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: indexable && !key.endsWith("/preview"),
      follow: indexable,
    },
    openGraph: {
      title,
      description,
      url,
      images,
      type: key.startsWith("articles/") ? "article" : "website",
      siteName: person.name,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export function schema(key: string) {
  const id = base + "/#person",
    url = base + "/" + (key ? key + "/" : "");
  const profile = {
    "@type": "Person",
    "@id": id,
    name: person.name,
    alternateName: [person.brand, "Etarigbenu Wisdom"],
    url: base + "/",
    jobTitle: person.title,
    image: base + person.photo,
    description: person.intro,
    sameAs: [github, person.linkedin, ...person.links.map((l) => l.url)],
    knowsAbout: [...new Set(Object.values(skills).flat())],
    alumniOf: education.map((e) => ({
      "@type": "EducationalOrganization",
      name: e.school,
    })),
  };
  const graph: object[] = [
    profile,
    {
      "@type": "WebSite",
      "@id": base + "/#website",
      name: person.name,
      url: base + "/",
      author: { "@id": id },
    },
  ];
  if (!key || key === "about")
    graph.push({ "@type": "ProfilePage", url, mainEntity: { "@id": id } });
  if (key)
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: ["", ...key.split("/")].map((_, i) => {
        const k = key.split("/").slice(0, i).join("/");
        return {
          "@type": "ListItem",
          position: i + 1,
          name: k ? paths[k]?.[0] : "Home",
          item: base + "/" + (k ? k + "/" : ""),
        };
      }),
    });
  const p = projects.find((x) => "projects/" + x.slug === key);
  if (p)
    graph.push({
      "@type":
        p.category === "Corporate website"
          ? "CreativeWork"
          : "SoftwareApplication",
      name: p.name,
      url: p.live,
      description: p.description,
      mainEntityOfPage: url,
      author: { "@id": id },
      applicationCategory: p.category,
    });
  const a = articles.find((x) => "articles/" + x.slug === key);
  if (a)
    graph.push({
      "@type": "BlogPosting",
      headline: a.title,
      url,
      author: { "@id": id },
      datePublished: a.date,
      dateModified: a.updated || a.date,
    });
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");
}
