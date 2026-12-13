export const person = {
  name: "Wisdom Etarigbenu",
  brand: "Dev Wisdom",
  title: "Full-Stack Developer",
  email: "etarigbenuw@gmail.com",
  location: "Port Harcourt, Nigeria",
  photo: "/wisdom.webp",
  github: "wisdometarigbenu",
  linkedin: "https://www.linkedin.com/in/wisdom-etarigbenu-308677259/",
  available: "Available for work",
  arrangement: "On-site and remote",
  years: 4,
  intro:
    "I build web apps for everyday tasks, from resizing photos for forms to keeping shops running offline.",
  bio: [
    "In secondary school, I kept wondering what happened behind the screens of the applications I used. I wanted to be able to build one from scratch. I started with HTML and CSS.",
    "At Admiralty University of Nigeria, my lecturers gave me a foundation in software engineering. The lessons stuck when I put them to work in the code editor. Building Vendora, for example, meant thinking through what should happen to a sale when the internet cuts out halfway through the day.",
    "I still enjoy starting with a blank screen and ending with something another person can use. These days, I’m especially interested in software architecture, cloud computing and artificial intelligence.",
  ],
  goal: "I want to grow into a senior engineering role, contribute to open source and lead teams building useful, accessible software in Africa and beyond.",
  updated: "2026-12-13",
  resume: "/Wisdom-Etarigbenu-CV.pdf",
  generateResume: true,
  links: [] as { name: string; url: string }[],
};
export const github = "https://github.com/" + person.github;
export const skills: Record<string, string[]> = {
  Languages: ["JavaScript", "TypeScript", "Python", "SQL"],
  Frontend: ["React", "Next.js", "HTML5", "CSS", "Tailwind CSS", "Vite"],
  Backend: ["Node.js", "Express", "Django", ".NET"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "IndexedDB", "Prisma"],
  "Cloud & tools": [
    "Git",
    "GitHub",
    "Docker",
    "VS Code",
    "CI/CD",
    "Vercel",
    "Google Cloud",
  ],
  "Data analysis": ["Power BI", "Excel", "Python", "SQL"],
};
export const tech: Record<string, string> = {
  React: "react",
  TypeScript: "typescript",
  "Node.js": "nodedotjs",
  Python: "python",
  "Next.js": "nextdotjs",
  PostgreSQL: "postgresql",
  JavaScript: "javascript",
  HTML5: "html5",
  CSS: "css",
  "Tailwind CSS": "tailwindcss",
  Vite: "vite",
  GitHub: "github",
  Express: "express",
  Django: "django",
  ".NET": "dotnet",
  MySQL: "mysql",
  MongoDB: "mongodb",
  Redis: "redis",
  Prisma: "prisma",
  Docker: "docker",
  Git: "git",
  "Google Cloud": "googlecloud",
  Vercel: "vercel",
  JSON: "json",
  JWT: "jsonwebtokens",
  PWA: "pwa",
};
export type Position = {
  role: string;
  company: string;
  start: string;
  end?: string;
  kind: string;
  points: string[];
  stack: string[];
  location?: string;
  url?: string;
  logo?: string;
  projects?: string[];
};
export const experience: Position[] = [
  {
    role: "Frontend Developer Intern",
    company: "ExcellentBridge",
    kind: "Internship",
    start: "2025-09",
    end: "2025-11",
    points: [
      "Translated wireframes into reusable components and responsive pages, including forms and navigation.",
      "Tested layouts across browsers and devices, fixed styling issues and collaborated with the team through GitHub.",
    ],
    stack: ["HTML5", "CSS", "JavaScript", "Git"],
  },
  {
    role: "Data Analyst Intern",
    company: "Aceplora",
    kind: "Internship",
    start: "2024-09",
    end: "2024-11",
    points: [
      "Cleaned datasets with Python and Excel and wrote SQL queries for reporting.",
      "Built Power BI dashboards to share business insights with the team.",
    ],
    stack: ["Power BI", "Python", "Excel", "SQL"],
  },
];
export const education = [
  {
    school: "Admiralty University of Nigeria",
    degree: "B.Sc. Software Engineering",
    year: "2026",
    details: "Second Class Upper · CGPA 4.25/5.00",
    project: "vendora",
    notes:
      "For my final year project, I built a retail system that can record sales offline and synchronise them when connectivity returns.",
  },
];
export type Credential = {
  title: string;
  issuer?: string;
  url: string;
  kind: string;
  issued?: string;
  expires?: string;
  id?: string;
  preview?: string;
  status?: "In progress" | "Completed" | "Expired";
  skills: string[];
};
export const certificates: Credential[] = [
  {
    title: "Data Analysis and Visualization with Python",
    issuer: "Microsoft",
    kind: "Course certificate",
    url: "https://coursera.org/share/b7a00a75206c5aff7f8de38d8875cb18",
    skills: ["Python", "Data analysis"],
  },
  {
    title: "Python Programming Fundamentals",
    kind: "Course certificate",
    url: "https://coursera.org/share/b17165871253a174a45d6182dd2946f6",
    skills: ["Python"],
  },
];
export const services: {
  title: string;
  summary: string;
  deliverables: string[];
  projects: string[];
}[] = [];
export const achievements: { title: string; body: string; link?: string }[] =
  [];
export const articles: {
  slug: string;
  title: string;
  summary: string;
  date: string;
  updated?: string;
  cover?: string;
  tags: string[];
  sections: { title: string; text: string; code?: string }[];
  projects: string[];
}[] = [];
export const inquiries = [
  "Employment opportunity",
  "Freelance project",
  "Software development",
  "Technical consulting",
  "Business collaboration",
  "Open-source collaboration",
  "General inquiry",
];
export function months(start: string, end?: string) {
  const serial = (s: string) =>
    Number(s.slice(0, 4)) * 12 + Number(s.slice(5, 7));
  return serial(end || new Date().toISOString()) - serial(start) + 1;
}
export function date(s: string) {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(s));
}
