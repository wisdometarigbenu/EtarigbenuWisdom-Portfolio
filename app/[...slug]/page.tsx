import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { paths, meta, schema, base } from "@/content/routes";
import { projects, pathFor, type Project } from "@/content/projects";
import {
  person,
  articles,
  services,
  achievements,
  github,
} from "@/content/profile";
import { Stack, External, Card, Actions, CV, Art } from "@/components/common";
import {
  Skills,
  Timeline,
  Education,
  Certificates,
  GitHub,
  Writing,
  ProjectLinks,
} from "@/components/sections";
import {
  Catalog,
  Contact,
  Gallery,
  Preview,
  Copy,
} from "@/components/interactive";
import { Print } from "@/components/shell";
type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(paths)
    .filter(Boolean)
    .map((k) => ({ slug: k.split("/") }));
}
export async function generateMetadata({ params }: Props) {
  return meta((await params).slug.join("/"));
}
function CaseStudy({ p }: { p: Project }) {
  const related = projects
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => Number(b.kind === p.kind) - Number(a.kind === p.kind))
    .slice(0, 2);
  const sections = [
    [
      p.brief ? "The client brief" : "Why I built this",
      p.brief ? <p>{p.brief}</p> : p.story?.map((t) => <p key={t}>{t}</p>),
    ],
    ["The problem", p.problem && <p>{p.problem}</p>],
    ["The solution", p.solution && <p>{p.solution}</p>],
    [
      p.kind === "Client-commissioned" ? "Services presented" : "Core features",
      !!p.features.length && (
        <div className="grid gap-3 sm:grid-cols-2">
          {p.features.map(([t, v, s]) => (
            <div className="box" key={t}>
              <h3>{t}</h3>
              {s && <strong>{s}</strong>}
              <p>{v}</p>
            </div>
          ))}
        </div>
      ),
    ],
    [
      "Technology stack",
      <div key="stack">
        <Stack items={p.stack} />
        {p.decisions?.map(([t, v]) => (
          <div className="decision" key={t}>
            <h3>{t}</h3>
            <p>{v}</p>
          </div>
        ))}
      </div>,
    ],
    ["My contribution", p.contribution && <p>{p.contribution}</p>],
    ["Development journey", p.journey?.map((t) => <p key={t}>{t}</p>)],
    [
      "Architecture",
      p.architecture && (
        <details open className="box">
          <summary>Data flow</summary>
          <ol className="flow">
            {p.architecture.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </details>
      ),
    ],
    ["Engineering challenge", p.challenge && <p>{p.challenge}</p>],
    ["Outcome", p.impact && <p>{p.impact}</p>],
    [
      "Client feedback",
      p.testimonial && (
        <blockquote>
          {p.testimonial.text} — {p.testimonial.author}
        </blockquote>
      ),
    ],
    ["Lessons learned", p.lessons && <p>{p.lessons}</p>],
    ["Next steps", p.roadmap?.map((t) => <p key={t}>{t}</p>)],
  ] as const;
  const visible = sections.filter(
    ([, v]) => v && (!Array.isArray(v) || v.length),
  );
  return (
    <>
      <div className="caseIntro">
        <div>
          <div className="meta">
            {[p.kind, p.status, p.year, p.role, p.start, p.end]
              .filter(Boolean)
              .join(" · ")}
          </div>
          <p className="lead">{p.description}</p>
          <Actions p={p} />
        </div>
        <Art p={p} />
      </div>
      {p.images && <Gallery images={p.images} />}
      <div className="caseBody">
        {visible.length > 4 && (
          <nav aria-label="Case study contents">
            {visible.map(([t], i) => (
              <a key={t} href={"#section-" + i}>
                {t}
              </a>
            ))}
          </nav>
        )}
        <div>
          {visible.map(([t, v], i) => (
            <section key={t} id={"section-" + i}>
              <h2>{t}</h2>
              {v}
            </section>
          ))}
        </div>
      </div>
      {!!related.length && (
        <>
          <h2>More projects</h2>
          <div className="cards">
            {related.map((x) => (
              <Card key={x.slug} p={x} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
function Details() {
  return (
    <div className="profileLinks">
      <a href={"mailto:" + person.email}>{person.email}</a>
      <External href={github}>GitHub</External>
      <External href={person.linkedin}>LinkedIn</External>
      {person.links.map((l) => (
        <External key={l.name} href={l.url}>
          {l.name}
        </External>
      ))}
    </div>
  );
}
function Resume() {
  return (
    <div className="resume">
      <div className="flex gap-3 flex-wrap noPrint">
        <CV />
        <Print />
      </div>
      <h2>{person.name}</h2>
      <strong>
        {person.title} · {person.location} · {person.arrangement}
      </strong>
      <Details />
      <p>
        {person.years} years of development experience. {person.intro}
      </p>
      <h2>Skills</h2>
      <Skills />
      <h2>Experience</h2>
      <Timeline />
      <h2>Selected work</h2>
      {projects.map((p) => (
        <article key={p.slug}>
          <h3>
            <Link href={pathFor(p)}>{p.name}</Link>
          </h3>
          <p>
            {p.summary} {p.stack.slice(0, 4).join(", ")}.
          </p>
        </article>
      ))}
      <h2>Education</h2>
      <Education />
      <h2>Certifications</h2>
      <Certificates />
      <p>Updated {person.updated}</p>
    </div>
  );
}
async function Body({ slug }: { slug: string[] }) {
  const [page, sub, mode] = slug;
  switch (page) {
    case "projects": {
      if (!sub)
        return (
          <Suspense
            fallback={
              <div className="cards">
                {projects.map((p) => (
                  <Card key={p.slug} p={p} />
                ))}
              </div>
            }
          >
            <Catalog />
          </Suspense>
        );
      const p = projects.find((x) => x.slug === sub);
      if (!p) notFound();
      return mode ? <Preview p={p} /> : <CaseStudy p={p} />;
    }
    case "resume":
      return <Resume />;
    case "about":
      return (
        <>
          <div className="about">
            <div>
              <h2>{person.name}</h2>
              <p className="lead">
                {person.title} · {person.years} years of development experience
              </p>
              {person.bio.map((b) => (
                <p key={b}>{b}</p>
              ))}
              <h3>Where I’m headed</h3>
              <p>{person.goal}</p>
              <Details />
            </div>
            <img
              src={person.photo}
              width={1176}
              height={1280}
              alt={person.name}
            />
          </div>
          {achievements.map((a) => (
            <div key={a.title} className="box">
              <h3>{a.title}</h3>
              <p>{a.body}</p>
              {a.link && <External href={a.link}>Evidence</External>}
            </div>
          ))}
          <h2>Education</h2>
          <Education />
          <h2 className="mt-10">Public repositories</h2>
          <Suspense fallback={<p>Loading repositories…</p>}>
            <GitHub />
          </Suspense>
        </>
      );
    case "skills":
      return (
        <>
          <p className="lead">
            Choose a linked technology to see the projects that use it.
          </p>
          <Skills />
        </>
      );
    case "experience":
      return (
        <>
          <Timeline />
          <Link className="btn primary" href="/resume/">
            View résumé
          </Link>
        </>
      );
    case "education":
      return (
        <>
          <Education />
          <Link className="btn mt-6" href="/certifications/">
            View certifications
          </Link>
        </>
      );
    case "certifications":
      return <Certificates />;
    case "contact":
      return (
        <>
          <p className="lead">
            {person.available} · {person.arrangement} · {person.location}
          </p>
          <Details />
          <Contact
            enabled={
              !!(
                process.env.CONTACT_FROM &&
                process.env.CONTACT_TO &&
                process.env.RESEND_API_KEY &&
                process.env.SITE_URL &&
                process.env.STATIC_PREVIEW !== "1" &&
                Boolean(process.env.TURNSTILE_SECRET) ===
                  Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY)
              )
            }
          />
        </>
      );
    case "privacy":
      return (
        <section className="prose">
          <h2>Browsing</h2>
          <p>
            This portfolio stores your theme choice on your device. The hosting
            provider may process IP addresses and request logs to deliver the
            site and prevent abuse.{" "}
            {process.env.NEXT_PUBLIC_UMAMI_SITE_ID
              ? "Umami measures page views and interactions with portfolio links."
              : "No portfolio analytics are enabled."}
          </p>
          <h2>Contact</h2>
          <p>
            The email option prepares a draft in your email app. If direct
            delivery is enabled, Resend processes the details you submit and
            Cloudflare Turnstile may check for spam. The site has no message
            database. Correspondence can remain in email until the inquiry is
            resolved or longer if needed for an ongoing relationship.
          </p>
          <h2>Previews</h2>
          <p>
            Launching an external preview shares connection information with
            that website. Its privacy terms apply. The bundled PixelSlim demo
            processes selected images in your browser.
          </p>
          <h2>Your information</h2>
          <p>
            To ask about access, correction or deletion, contact{" "}
            <a className="textlink" href={"mailto:" + person.email}>
              {person.email}
            </a>
            .
          </p>
        </section>
      );
    case "services":
      return services.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          <p>{s.summary}</p>
          {s.deliverables.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <ProjectLinks ids={s.projects} />
          <Link href="/contact/">Discuss this service</Link>
        </section>
      ));
    case "articles": {
      const a = articles.find((t) => t.slug === sub);
      if (!a) return <Writing />;
      const hl = (await import("highlight.js")).default;
      return (
        <article className="prose">
          <div className="meta">
            {person.name} · {a.date} ·{" "}
            {Math.max(
              1,
              Math.ceil(
                a.sections
                  .map((t) => t.text)
                  .join(" ")
                  .split(/\s+/).length / 210,
              ),
            )}{" "}
            min read
          </div>
          {a.cover && <img src={a.cover} alt="" />}
          <p>{a.summary}</p>
          <nav>
            {a.sections.map((t, i) => (
              <a key={t.title} href={"#part" + i}>
                {t.title}
              </a>
            ))}
          </nav>
          {a.sections.map((t, i) => (
            <section id={"part" + i} key={t.title}>
              <h2>{t.title}</h2>
              <p>{t.text}</p>
              {t.code && (
                <>
                  <pre
                    dangerouslySetInnerHTML={{
                      __html: hl.highlightAuto(t.code).value,
                    }}
                  />
                  <Copy value={t.code} />
                </>
              )}
            </section>
          ))}
          <ProjectLinks ids={a.projects} />
          <Copy value={base + "/articles/" + a.slug + "/"} />
        </article>
      );
    }
    default:
      notFound();
  }
}
export default async function Page({ params }: Props) {
  const { slug } = await params,
    key = slug.join("/");
  if (!Object.hasOwn(paths, key)) notFound();
  return (
    <div className="wrap inner">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema(key) }}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {slug.map((part, i) => {
          const k = slug.slice(0, i + 1).join("/");
          return (
            <span key={part}>
              <ChevronRight size={14} />
              {i === slug.length - 1 ? (
                paths[k][0]
              ) : (
                <Link href={"/" + k + "/"}>{paths[k][0]}</Link>
              )}
            </span>
          );
        })}
      </nav>
      <h1>
        {paths[key][0]}
        <span>.</span>
      </h1>
      <Body slug={slug} />
    </div>
  );
}
