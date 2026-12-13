import Link from "next/link";
import { Mail, ExternalLink, Download } from "lucide-react";
import { person, github, tech } from "@/content/profile";
import { type Project, pathFor, hasPreview } from "@/content/projects";
import { Eye } from "lucide-react";
import type { ReactNode } from "react";
export function External({
  href,
  children,
  className = "",
  event,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  event?: string;
}) {
  return (
    <a
      className={"external " + className}
      target="_blank"
      rel="noreferrer noopener"
      href={href}
      data-umami-event={event}
    >
      {children}
      <ExternalLink size={15} aria-label="Opens in new tab" />
    </a>
  );
}
export function Socials() {
  return (
    <div className="social flex items-center gap-5">
      <a
        aria-label="GitHub profile"
        href={github}
        target="_blank"
        rel="noreferrer"
        data-umami-event="GitHub"
      >
        <img width="22" height="22" src="/icons/github.svg" alt="" />
      </a>
      <a
        aria-label="LinkedIn profile"
        href={person.linkedin}
        target="_blank"
        rel="noreferrer"
        data-umami-event="LinkedIn"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2m2 9v11h3V9zm1.5-5a1.83 1.83 0 1 0 0 3.66A1.83 1.83 0 0 0 5.5 4M10 9v11h3.2v-5.4c0-3.45 3.9-3.67 3.9 0V20h3.2v-6.5c0-5.3-5-5.8-7.2-3.05V9z"
            fillRule="evenodd"
          />
        </svg>
      </a>
      <a aria-label="Email Wisdom" href={"mailto:" + person.email}>
        <Mail size={24} />
      </a>
    </div>
  );
}
export function CV() {
  return (
    <a
      href={person.resume}
      download
      className="btn primary"
      data-umami-event="Download CV"
    >
      <Download />
      Download résumé
    </a>
  );
}
export function Stack({
  items,
  filterable = true,
}: {
  items: string[];
  filterable?: boolean;
}) {
  return (
    <div className="stack flex flex-wrap gap-2">
      {items.map((t) => {
        const chip = (
          <>
            {tech[t] && (
              <img
                className="icon"
                src={"/icons/" + tech[t] + ".svg"}
                alt=""
                width={16}
                height={16}
              />
            )}
            {t}
          </>
        );
        return filterable ? (
          <Link
            className="tag"
            key={t}
            href={"/projects/?tech=" + encodeURIComponent(t)}
          >
            {chip}
          </Link>
        ) : (
          <span className="tag" key={t}>
            {chip}
          </span>
        );
      })}
    </div>
  );
}
export function Art({ p }: { p: Project }) {
  return (
    <div aria-hidden="true" className={"art " + p.slug}>
      {p.cover ? (
        <img src={p.cover} alt="" />
      ) : (
        <>
          <div className="art-grid" />
          {p.slug === "vendora" ? (
            <div className="store-art">
              <div className="vbase" />
              <div className="vbase second" />
              <div className="vtop">
                <svg viewBox="0 0 100 100">
                  <path fill="white" d="M12 24h22l18 35 15-35h21L61 80H41z" />
                  <path fill="#7ff9fa" d="M66 24h22L62 53H50z" />
                </svg>
              </div>
            </div>
          ) : p.slug === "pixelslim" ? (
            <div className="pic-art">
              <div />
              <div />
              <div>
                <svg viewBox="0 0 180 132">
                  <circle fill="#e8ff94" cx="126" cy="36" r="15" />
                  <path
                    fill="#81cc51"
                    d="M0 102L48 60q8-8 16 0l40 40 30-29q7-6 14 0l32 26v35H0Z"
                  />
                  <path fill="#1c583e" d="M0 130L62 78q10-9 21 0l54 54H0Z" />
                </svg>
              </div>
              <i />
            </div>
          ) : p.slug === "afripulse" ? (
            <svg className="af-art" viewBox="0 0 400 240">
              <defs>
                <pattern
                  id="dots"
                  width="5"
                  height="5"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.55" fill="#35ecba" />
                </pattern>
              </defs>
              <path
                fill="url(#dots)"
                d="M117 49l31-22 62-9 7 16 31 6 24-2 15 25 15 24 22-4-7 18-23 23-3 24-13 8-4 21-18 20-15 24-23 3-16-38-7-32-16-18 8-17-20-12-35 4-22-10-11-21zM309 166l10-8-7 33-10 2Z"
              />
              <path
                fill="none"
                stroke="#54f9c1"
                strokeWidth="3"
                d="M0 171l45-15 24 4 34-28 12 7 42-31 23 8 19-13 27 31 15-10 16 7 23-35 17 5 33-48 14 9 56-35"
              />
            </svg>
          ) : (
            <div className="initials">
              {p.name
                .split(" ")
                .filter((w) => w !== "&")
                .map((w) => w[0])
                .join("")}
            </div>
          )}
        </>
      )}
      {!p.cover && p.images?.length ? (
        <img className="appShot" src={p.images[0].src} alt="" loading="lazy" />
      ) : null}
    </div>
  );
}
export function Actions({
  p,
  preview = true,
}: {
  p: Project;
  preview?: boolean;
}) {
  return (
    <div className="actions flex flex-wrap items-center gap-3">
      {preview && hasPreview(p) && (
        <Link
          className="btn primary"
          href={pathFor(p) + "preview/"}
          data-umami-event={"Preview " + p.name}
        >
          <Eye />
          Preview application
        </Link>
      )}
      {p.live && (
        <External className="btn" href={p.live} event={"Visit " + p.name}>
          Visit live website
        </External>
      )}
      {p.repo && (
        <External className="btn" href={p.repo} event="Repository">
          Source code
        </External>
      )}
      {p.docs && <External href={p.docs}>Documentation</External>}
    </div>
  );
}
export function Card({ p }: { p: Project }) {
  return (
    <article className="card">
      <Link href={pathFor(p)} className="cardLink">
        <Art p={p} />
        <div className="meta">
          {p.kind} · {p.status}
          {p.year ? " · " + p.year : ""}
        </div>
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
      </Link>
      <Stack items={p.stack.slice(0, 3)} />
      <div className="cardFoot">
        <Link className="textlink" href={pathFor(p)}>
          Case study<span className="sr-only"> for {p.name}</span>
        </Link>
        {hasPreview(p) && (
          <Link
            href={pathFor(p) + "preview/"}
            className="previewLink"
            data-umami-event={"Preview " + p.name}
          >
            <Eye size={17} />
            Preview<span className="sr-only"> {p.name}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
