import { github } from "./profile";
export type Project = {
  slug: string;
  name: string;
  repo?: string;
  live?: string;
  kind: string;
  industry: string;
  category: string;
  status: string;
  summary: string;
  description: string;
  stack: string[];
  featured?: boolean;
  role?: string;
  year?: number;
  start?: string;
  end?: string;
  logo?: string;
  story?: string[];
  brief?: string;
  problem?: string;
  solution?: string;
  features: [string, string, string?][];
  architecture?: string[];
  decisions?: [string, string][];
  challenge?: string;
  impact?: string;
  contribution?: string;
  journey?: string[];
  lessons?: string;
  roadmap?: string[];
  testimonial?: { author: string; text: string };
  images?: { src: string; alt: string }[];
  video?: string;
  embed?: string;
  docs?: string;
  seo?: string;
  cover?: string;
};
export const projects: Project[] = [
  {
    name: "Vendora",
    slug: "vendora",
    images: [
      {
        src: "/vendora.jpg",
        alt: "Vendora retail point of sale and inventory homepage",
      },
    ],
    kind: "Personal · Final year project",
    role: "Student developer",
    year: 2026,
    category: "Web application",
    industry: "Retail",
    featured: true,
    status: "Completed",
    live: "https://vendora-lilac-sigma.vercel.app/",
    repo: github + "/Vendora",
    summary:
      "An offline-first point of sale and inventory system for small retailers.",
    description:
      "Vendora brings sales, stock, payments and staff permissions into one retail platform. Each business has its own workspace, and a cashier can keep recording sales when the internet goes down.",
    stack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "IndexedDB",
      "Paystack",
      "Tailwind CSS",
      "JWT",
      "PWA",
      "Vite",
    ],
    story: [
      "Over four years, I watched how shops around my university handled everyday sales. A handwritten entry could tell you what someone bought. Working out what was left on the shelf, who made the sale and whether the payment matched took more work.",
      "For my final year project, I wanted to bring those records together. There was one constraint I kept coming back to. If the connection dropped, a customer standing at the counter still needed to be served.",
    ],
    problem:
      "Paper records, separate payment tools and unreliable connectivity make it difficult to keep a consistent picture of stock and revenue.",
    solution:
      "The point of sale keeps a local transaction queue. When the connection returns, the application sends pending sales to the server so the business can reconcile its records.",
    features: [
      [
        "Offline checkout",
        "Keep recording sales during an outage and sync later.",
      ],
      [
        "Inventory",
        "Manage prices, categories, restocking and low-stock alerts.",
      ],
      ["Sales analysis", "Review revenue and top products with Recharts."],
      [
        "Payments",
        "Handle business wallets, virtual accounts and withdrawals with Paystack.",
      ],
      [
        "Access control",
        "Assign role-specific permissions to staff and platform administrators.",
      ],
      ["Audit history", "Preserve an append-only record of activity."],
    ],
    decisions: [
      [
        "React, Vite & Tailwind CSS",
        "A component-based interface serves checkout and reporting. The PWA plugin makes the app installable.",
      ],
      [
        "Dexie.js & IndexedDB",
        "The browser holds cached records and pending transactions locally. Until a sync succeeds, those sales depend on that device’s storage.",
      ],
      [
        "Node.js & Express",
        "A REST API validates input with Zod. Access and refresh tokens, bcrypt and email codes support authentication.",
      ],
      [
        "PostgreSQL & Prisma",
        "Business identifiers separate tenant records. Transactions group stock changes with sales, and database triggers protect the audit trail.",
      ],
    ],
    architecture: [
      "Cashier’s browser",
      "IndexedDB queue",
      "Express API",
      "PostgreSQL",
    ],
    contribution:
      "I designed and implemented Vendora as my Software Engineering final year project, including checkout, inventory, user permissions, analytics and offline synchronisation.",
    challenge:
      "A sale can happen locally before the central database knows about it. Keeping a local queue allows checkout to continue, while central reports depend on successful synchronisation.",
    impact:
      "The completed project includes an installable point of sale, a multi-business backend and a technical report covering feasibility, requirements and system design.",
  },
  {
    name: "PixelSlim",
    slug: "pixelslim",
    kind: "Personal",
    role: "Creator & developer",
    category: "Utility",
    industry: "Image processing",
    featured: true,
    status: "Completed",
    live: "https://pixelslim-delta.vercel.app/",
    repo: github + "/PixelSlim",
    embed: "/pixelslim/index.html",
    logo: "/pixelslim/mark.svg",
    summary:
      "Compress, resize and convert photos without uploading them to a server.",
    description:
      "PixelSlim helps students, applicants and professionals prepare images for online forms. Choose the dimensions, format and file size, then save individual files or download a ZIP.",
    stack: [
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Web Workers",
      "Canvas API",
      "JSZip",
      "FileSaver.js",
      "HTML5",
      "CSS",
    ],
    story: [
      "At the registration centre at Admiralty University of Nigeria, I was completing my NERD registration as part of the process for NYSC eligibility. My JPEG and PNG files didn’t meet the upload requirements.",
      "I tried several online tools. Adjusting the dimensions in one place and the file size in another made a small task take far longer than I expected. I built PixelSlim so I could do it all in one browser tab and keep the files on my device.",
    ],
    problem:
      "A photo can meet a form’s pixel dimensions and still exceed its file-size limit. Preparing several images adds repeated work.",
    solution:
      "A browser worker decodes, draws and encodes the image locally. Users can adjust the size, compare the result and export only when it fits their needs.",
    features: [
      [
        "Target file size",
        "Search JPEG or WebP quality settings for a result within a chosen limit.",
      ],
      [
        "Resize and crop",
        "Set custom dimensions or use centre-cropped presets.",
      ],
      ["Format conversion", "Prepare JPEG, WebP, PNG and BMP files."],
      [
        "Batch export",
        "Save processed files individually or together in one ZIP.",
      ],
    ],
    decisions: [
      [
        "TypeScript & Vite",
        "Typed messages connect the interface and image worker. Vite builds the separate worker and browser bundles.",
      ],
      [
        "File API & Web Workers",
        "The browser reads selected files and runs image processing away from the interface thread.",
      ],
      [
        "OffscreenCanvas",
        "The worker draws a decoded bitmap at the chosen dimensions. Available encoders vary by browser.",
      ],
      [
        "JSZip & FileSaver.js",
        "Generate a ZIP locally and trigger a browser download without a file server.",
      ],
    ],
    architecture: ["Local file", "Web Worker", "OffscreenCanvas", "Download"],
    challenge:
      "An exact size is not always possible. For JPEG and WebP the worker tests a range of quality settings, keeps the best tested fit and reports when it cannot meet the target.",
    contribution:
      "I identified the registration problem and developed a browser utility that combines compression, resizing, conversion and batch downloads.",
    impact:
      "The included demo can process a sample photo or a local file without an account or upload.",
    images: [
      {
        src: "/pixelslim.jpg",
        alt: "PixelSlim file drop area and export settings",
      },
      {
        src: "/pixel-result.jpg",
        alt: "PixelSlim comparing the sample photograph before and after WebP compression",
      },
    ],
  },
  {
    name: "AfriPulse",
    slug: "afripulse",
    images: [
      {
        src: "/afripulse.jpg",
        alt: "AfriPulse market overview with economic indicators and research signals",
      },
    ],
    kind: "Personal",
    category: "Web application",
    industry: "Financial research",
    status: "Ongoing",
    featured: true,
    live: "https://afri-pulse-sooty.vercel.app/",
    repo: github + "/AfriPulse",
    summary:
      "Explore how economic events could affect listed companies across Africa.",
    description:
      "AfriPulse is a local-first research platform for exploring African companies, markets and economic history. It connects events with potential company exposure and keeps the source and date in view.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Python",
      "CSS",
      "JSON",
      "ES Modules",
    ],
    problem:
      "A rate change, election or new regulation can matter to a business in several ways. A headline alone rarely shows which company is exposed, how current the data is or how much confidence to place in a conclusion.",
    solution:
      "AfriPulse organises dated records by country, exchange and company. Research signals distinguish supporting evidence from possible effects that still need investigation.",
    features: [
      [
        "Company discovery",
        "Search listings across exchanges and review company profiles.",
      ],
      ["Economic history", "Compare economic indicators and GDP histories."],
      [
        "Event research",
        "Follow policy decisions, IPOs, elections and earnings through linked sources.",
      ],
      [
        "Personal research",
        "Organise watchlists, alerts and portfolio observations.",
      ],
      [
        "Soren",
        "A local research assistant designed to answer from cited records and flag gaps in the evidence.",
        "In development",
      ],
    ],
    decisions: [
      [
        "React, TypeScript & Vite",
        "The research interface combines directory searches, profiles, timelines and dashboards.",
      ],
      [
        "Node.js & Python",
        "Data tools prepare records for analysis and comparison.",
      ],
      [
        "JSON & native ES modules",
        "Structured snapshots can be inspected locally. Their coverage and freshness depend on the source and refresh date.",
      ],
    ],
    architecture: [
      "Dated sources",
      "Cleaned records",
      "Company mapping",
      "Research view",
    ],
    challenge:
      "A bank name may refer to several listed entities. Matching a name with its exchange and company profile helps distinguish a parent company from a subsidiary.",
    roadmap: [
      "Continue developing Soren’s citation-based answers and make gaps in source coverage clear.",
    ],
  },
  {
    name: "Wisdom Consult & Associates",
    slug: "wisdom-consult",
    images: [
      {
        src: "/wisdom-consult.jpg",
        alt: "Wisdom Consult accounting and advisory services homepage",
      },
    ],
    cover: "/wisdom-consult.jpg",
    kind: "Client-commissioned",
    status: "Completed",
    category: "Corporate website",
    industry: "Accounting",
    live: "https://wisdom-consult-and-associates-suq4.vercel.app/",
    repo: github + "/wisdom-consult-and-associates",
    summary: "A website for an accounting and business advisory practice.",
    description:
      "The site introduces the firm and its work in financial reporting, tax, internal controls and business advisory services.",
    stack: ["Next.js", "React", "TypeScript", "CSS"],
    features: [
      ["Accounting", "Bookkeeping and financial reporting services."],
      [
        "Compliance",
        "Tax, regulatory compliance, internal controls and forensic reviews.",
      ],
      ["Advisory", "Financial advice and corporate finance training."],
    ],
  },
  {
    name: "Aegis Maritime",
    slug: "aegis-maritime",
    images: [
      {
        src: "/aegis-maritime.jpg",
        alt: "Aegis Maritime Group homepage showing a container ship and service navigation",
      },
    ],
    cover: "/aegis-maritime.jpg",
    kind: "Client-commissioned",
    status: "Completed",
    category: "Corporate website",
    industry: "Maritime",
    live: "https://aegismaritime.vercel.app/",
    repo: github + "/Aegis-Maritime",
    summary: "A corporate website for Aegis Maritime Group.",
    description:
      "A public introduction to Aegis Maritime Group and its maritime services.",
    stack: ["HTML5", "CSS", "JavaScript"],
    features: [
      ["Vessel operations", "Vessel management and offshore support."],
      ["Technical services", "Ship repair and dry-docking services."],
    ],
  },
];
export const pathFor = (p: Project) => "/projects/" + p.slug + "/";
export const hasPreview = (p: Project) =>
  !!(p.live || p.embed || p.images?.length || p.video);
