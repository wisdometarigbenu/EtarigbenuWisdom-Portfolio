import {
  person,
  github,
  skills,
  experience,
  education,
  certificates,
  months,
  date,
  articles,
} from "@/content/profile";
import { projects, pathFor } from "@/content/projects";
import { Stack, External } from "./common";
import Link from "next/link";
import { GraduationCap, Award } from "lucide-react";
export function Skills() {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {Object.entries(skills).map(([group, items]) => (
        <section key={group} className="box">
          <h3>{group}</h3>
          <Stack
            items={items.filter((i) =>
              projects.some((p) => p.stack.includes(i)),
            )}
          />
          <Stack
            items={items.filter(
              (i) => !projects.some((p) => p.stack.includes(i)),
            )}
            filterable={false}
          />
        </section>
      ))}
    </div>
  );
}
export function Timeline() {
  return (
    <div className="timeline">
      {experience.map((e) => (
        <article key={e.company}>
          <div className="meta">
            {date(e.start)} – {e.end ? date(e.end) : "Present"} ·{" "}
            {months(e.start, e.end)} months
          </div>
          <h3>{e.role}</h3>
          <strong>{e.company}</strong>
          {e.points.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <Stack items={e.stack} filterable={false} />
        </article>
      ))}
    </div>
  );
}
export function Education() {
  return (
    <>
      {education.map((e) => (
        <div key={e.school} className="box">
          <GraduationCap />
          <h3>{e.degree}</h3>
          <strong>
            {e.school} · {e.year}
          </strong>
          <p>{e.details}</p>
          <p>{e.notes}</p>
          {e.project && (
            <Link href={"/projects/" + e.project + "/"} className="textlink">
              View final year project
            </Link>
          )}
        </div>
      ))}
    </>
  );
}
export function Certificates() {
  return (
    <div className="grid gap-4">
      {certificates.map((c) => (
        <div className="box" key={c.title}>
          <Award />
          <h3>{c.title}</h3>
          <p>
            {[
              c.issuer,
              "Coursera",
              c.kind,
              c.status,
              c.issued,
              c.id,
              c.expires && "Expires " + c.expires,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <Stack items={c.skills} filterable={false} />
          <div className="flex gap-4 mt-3">
            {c.preview && <External href={c.preview}>Preview</External>}
            {c.url && <External href={c.url}>View credential</External>}
          </div>
        </div>
      ))}
    </div>
  );
}
export function Writing() {
  return (
    <div className="cards">
      {articles.map((a) => (
        <Link className="box" key={a.slug} href={"/articles/" + a.slug + "/"}>
          <span>{a.date}</span>
          <h3>{a.title}</h3>
          <p>{a.summary}</p>
        </Link>
      ))}
    </div>
  );
}
export function ProjectLinks({ ids }: { ids: string[] }) {
  return (
    <div className="stack">
      {projects
        .filter((p) => ids.includes(p.slug))
        .map((p) => (
          <Link className="tag" key={p.slug} href={pathFor(p)}>
            {p.name}
          </Link>
        ))}
    </div>
  );
}
export async function GitHub() {
  type Repo = {
    name: string;
    html_url: string;
    private: boolean;
    description: string;
    language: string;
    stargazers_count: number;
    forks_count: number;
    pushed_at: string;
  };
  const direct = <External href={github}>View GitHub profile</External>;
  if (process.env.STATIC_PREVIEW === "1" || process.env.SKIP_GITHUB === "1")
    return direct;
  let shown: Repo[] = [];
  try {
    const opts = {
      headers: process.env.GITHUB_TOKEN
        ? { Authorization: "Bearer " + process.env.GITHUB_TOKEN }
        : undefined,
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 3600 },
    };
    const res = await fetch(
      "https://api.github.com/users/" +
        person.github +
        "/repos?type=owner&sort=pushed&per_page=100",
      opts,
    );
    if (!res.ok) return direct;
    const repos: Repo[] = await res.json();
    shown = repos.filter(
      (r) =>
        r.private === false &&
        projects.some(
          (p) => p.repo?.toLowerCase() === r.html_url.toLowerCase(),
        ),
    );
  } catch {
    return direct;
  }
  return (
    <>
      {direct}
      <div className="cards mt-5">
        {shown.map((r) => (
          <div className="box" key={r.name}>
            <External href={r.html_url}>{r.name}</External>
            <p>{r.description}</p>
            <div className="meta">
              {r.language} · {r.stargazers_count} stars · {r.forks_count} forks
              · Pushed {date(r.pushed_at)}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
