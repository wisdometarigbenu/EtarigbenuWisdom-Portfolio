"use client";
import { useState, useRef, useEffect, type FormEvent } from "react";
import {
  Search,
  Maximize2,
  Minimize2,
  Tablet,
  Smartphone,
  Monitor,
  X,
  ZoomIn,
  ZoomOut,
  Send,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { projects, type Project } from "@/content/projects";
import { person, inquiries } from "@/content/profile";
import { Card, Actions } from "./common";
import Script from "next/script";
const facets = ["stack", "industry", "category", "kind", "status"] as const;
const labels = ["Technology", "Industry", "Category", "Project type", "Status"];
export function Catalog() {
  const params = useSearchParams();
  return (
    <SearchResults
      key={params.get("tech") || ""}
      initial={params.get("tech") || ""}
    />
  );
}
function SearchResults({ initial }: { initial: string }) {
  const [query, search] = useState(""),
    [filters, update] = useState<Record<string, string>>({ stack: initial }),
    [order, sort] = useState("Featured first");
  const visible = projects.filter(
    (p) =>
      [p.name, p.description, p.summary, p.industry, p.category, ...p.stack]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      facets.every(
        (k) =>
          !filters[k] ||
          (k === "stack" ? p.stack.includes(filters[k]) : p[k] === filters[k]),
      ),
  );
  if (order === "A to Z") visible.sort((a, b) => a.name.localeCompare(b.name));
  else if (order === "Newest")
    visible.sort((a, b) => (b.year || 0) - (a.year || 0));
  else visible.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  return (
    <>
      <div className="flex flex-wrap items-center gap-3 controls">
        <label className="search">
          <Search size={18} />
          <input
            aria-label="Search projects"
            placeholder="Search projects or technologies"
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <select
          aria-label="Technology"
          value={filters.stack || ""}
          onChange={(e) => update({ ...filters, stack: e.target.value })}
        >
          <option value="">All technologies</option>
          {[...new Set(projects.flatMap((p) => p.stack))].sort().map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select
          aria-label="Sort projects"
          value={order}
          onChange={(e) => sort(e.target.value)}
        >
          {["Featured first", "Newest", "A to Z"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <details className="filters">
        <summary>More filters</summary>
        <div className="flex flex-wrap gap-3">
          {facets.slice(1).map((k, i) => (
            <select
              aria-label={labels[i + 1]}
              key={k}
              value={filters[k] || ""}
              onChange={(e) => update({ ...filters, [k]: e.target.value })}
            >
              <option value="">{labels[i + 1]}</option>
              {[...new Set(projects.map((p) => String(p[k])))].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          ))}
        </div>
      </details>
      <div className="flex gap-5 items-center mb-6">
        <span role="status">
          {visible.length} of {projects.length} projects
        </span>
        {(query || Object.values(filters).some(Boolean)) && (
          <button
            className="textlink"
            onClick={() => {
              search("");
              update({});
              sort("Featured first");
              window.history.replaceState(null, "", "/projects/");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      <div className="cards">
        {visible.map((p) => (
          <Card key={p.slug} p={p} />
        ))}
      </div>
      {!visible.length && (
        <p>
          No matching projects. Try another technology or clear the filters.
        </p>
      )}
    </>
  );
}
export function Gallery({
  images,
}: {
  images: NonNullable<Project["images"]>;
}) {
  const modal = useRef<HTMLDialogElement>(null),
    [idx, show] = useState(0),
    [zoom, setZoom] = useState(false);
  if (!images.length) return null;
  function move(n: number) {
    show((idx + n + images.length) % images.length);
    setZoom(false);
  }
  return (
    <div className="gallery">
      {images.map((im, i) => (
        <button
          key={im.src}
          onClick={() => {
            show(i);
            setZoom(false);
            modal.current?.showModal();
          }}
        >
          <img loading="lazy" alt={im.alt} src={im.src} />
          <span>Enlarge image</span>
        </button>
      ))}
      <dialog
        aria-label="Project gallery"
        ref={modal}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="tools">
          {images.length > 1 && (
            <>
              <button onClick={() => move(-1)}>Previous</button>
              <button onClick={() => move(1)}>Next</button>
            </>
          )}
          <button aria-label="Toggle zoom" onClick={() => setZoom(!zoom)}>
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button
            aria-label="Close gallery"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="overflow-auto">
          <img
            style={{ width: zoom ? "180%" : "100%", maxWidth: "none" }}
            src={images[idx].src}
            alt={images[idx].alt}
          />
        </div>
      </dialog>
    </div>
  );
}
export function Preview({ p }: { p: Project }) {
  const [size, set] = useState("Desktop"),
    [state, change] = useState<"idle" | "loading" | "open" | "failed">("idle"),
    frame = useRef<HTMLDivElement>(null),
    [full, expand] = useState(false);
  const src = p.embed || p.live,
    local = src?.startsWith("/");
  useEffect(() => {
    if (state === "loading") {
      const timeout = setTimeout(() => change("failed"), 12000);
      return () => clearTimeout(timeout);
    }
  }, [state]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") expand(false);
    };
    const exit = () => expand(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", exit);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("fullscreenchange", exit);
      document.removeEventListener("keydown", key);
    };
  }, []);
  async function fullscreen() {
    if (full) {
      if (document.fullscreenElement) await document.exitFullscreen();
      expand(false);
    } else {
      expand(true);
      try {
        await frame.current?.requestFullscreen();
      } catch {
        /* CSS expanded view */
      }
    }
  }
  return (
    <>
      <div className={"frame " + (full ? "expanded" : "")} ref={frame}>
        <div className="tools">
          {[Monitor, Tablet, Smartphone].map((Icon, i) => {
            const label = ["Desktop", "Tablet", "Mobile"][i];
            return (
              <button
                title={label}
                key={label}
                aria-label={label}
                aria-pressed={size === label}
                onClick={() => set(label)}
              >
                <Icon />
              </button>
            );
          })}
          <button
            title="Full screen"
            aria-label={full ? "Exit full screen" : "Full screen"}
            onClick={fullscreen}
          >
            {full ? <Minimize2 /> : <Maximize2 />}
          </button>
          {state === "open" && (
            <button onClick={() => change("idle")}>Close</button>
          )}
        </div>
        <div className="stage">
          <div className={"device " + size}>
            {src && (state === "loading" || state === "open") && (
              <iframe
                title={p.name + " application"}
                src={src}
                referrerPolicy="no-referrer"
                sandbox={
                  local
                    ? "allow-scripts allow-same-origin allow-downloads"
                    : "allow-scripts allow-same-origin"
                }
                onLoad={() => change("open")}
                onError={() => change("failed")}
              />
            )}
            {state !== "open" && (
              <div className="placeholder">
                {p.images?.[0] && (
                  <img className="screenBack" src={p.images[0].src} alt="" />
                )}
                <h2>{p.name}</h2>
                <p>
                  {state === "failed"
                    ? "This preview could not load. Try the live website below."
                    : state === "loading"
                      ? "Loading preview…"
                      : local
                        ? "Try the bundled app with a sample image or your own file. Processing stays on your device."
                        : "Load the external website in a restricted frame. Use the live site for sign-in, forms and payments."}
                </p>
                {src && state !== "loading" && (
                  <button
                    className="btn primary"
                    onClick={() => change("loading")}
                  >
                    {state === "failed" ? "Retry" : "Launch preview"}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      {!local && (
        <p className="note">
          If the embedded site does not load, view the screenshot below or visit
          the live website.
        </p>
      )}
      <Actions p={p} preview={false} />
      {p.images && <Gallery images={p.images} />}
      {p.video && <video controls preload="none" src={p.video} />}
    </>
  );
}
export function Copy({ value }: { value: string }) {
  const [label, set] = useState("Copy");
  return (
    <button
      className="btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("Copied");
        } catch {
          set("Select text to copy");
        }
      }}
    >
      <CopyIcon />
      {label}
    </button>
  );
}
function CopyIcon() {
  return <span aria-hidden>⧉</span>;
}
export function Contact({ enabled }: { enabled: boolean }) {
  const [status, set] = useState(""),
    key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      body = Object.fromEntries(new FormData(form));
    if (!enabled) {
      const msg = [
        "Name",
        "Email",
        "Company",
        "Inquiry",
        "Budget",
        "Timeline",
        "Message",
      ]
        .filter((k) => body[k])
        .map((k) => k + " — " + body[k])
        .join("\n");
      window.location.href =
        "mailto:" +
        person.email +
        "?subject=" +
        encodeURIComponent(String(body.Subject)) +
        "&body=" +
        encodeURIComponent(msg);
      set(
        "Finish sending in your email app. If it did not open, use the email address above.",
      );
      return;
    }
    set("Sending…");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      set("Your message was accepted for delivery. Thank you.");
      form.reset();
    } catch {
      set("Delivery failed. Check your details or email me directly.");
    } finally {
      (
        window as Window & { turnstile?: { reset: () => void } }
      ).turnstile?.reset();
    }
  }
  return (
    <form className="contactForm" onSubmit={submit}>
      <p className="wide">
        {enabled
          ? "Send a message directly."
          : "Prepare a message here, then send it in your email app."}
      </p>
      {[
        "Name",
        "Email",
        "Company",
        "Inquiry",
        "Subject",
        "Budget",
        "Timeline",
        "Message",
      ].map((k) => {
        const optional = ["Company", "Budget", "Timeline"].includes(k);
        return (
          <label
            key={k}
            className={["Subject", "Message"].includes(k) ? "wide" : ""}
          >
            {k === "Name" ? "Full name" : k}
            {optional ? " (optional)" : ""}
            {k === "Message" ? (
              <textarea
                required
                name={k}
                rows={6}
                maxLength={3500}
                minLength={10}
              />
            ) : k === "Inquiry" ? (
              <select name={k}>
                {inquiries.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            ) : (
              <input
                name={k}
                maxLength={150}
                required={!optional}
                type={k === "Email" ? "email" : "text"}
              />
            )}
          </label>
        );
      })}
      <input
        name="website"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="hidden"
      />
      {enabled && key && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" />
          <div className="cf-turnstile wide" data-sitekey={key} />
        </>
      )}
      <label className="wide consent">
        <input type="checkbox" required /> I agree to the use of these details
        to respond to my inquiry.
      </label>
      <button
        className="btn primary"
        disabled={status === "Sending…"}
        data-umami-event="Contact action"
      >
        <Send />
        {enabled ? "Send message" : "Open email app"}
      </button>
      <p className="wide" role="status">
        {status}
      </p>
    </form>
  );
}
