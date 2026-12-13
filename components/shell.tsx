"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  Mail,
  MapPin,
  Layers,
  FileText,
  ChevronUp,
} from "lucide-react";
import { person } from "@/content/profile";
import { Socials } from "./common";
import { motion, useReducedMotion } from "motion/react";
export const nav = [
  ["Home", "/"],
  ["About", "/about/"],
  ["Projects", "/projects/"],
  ["Skills", "/skills/"],
  ["Experience", "/experience/"],
];
export function Brand() {
  return (
    <Link className="brand" href="/">
      <img src="/we.svg" alt="" width="51" height="32" />
      {person.brand}
    </Link>
  );
}
export function Header() {
  const path = usePathname(),
    [open, toggle] = useState(false),
    [dark, theme] = useState(false),
    btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      theme(document.documentElement.dataset.theme === "dark"),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  function changeTheme() {
    const value = dark ? "light" : "dark";
    document.documentElement.dataset.theme = value;
    theme(!dark);
    try {
      localStorage.setItem("wisdom-theme", value);
    } catch {}
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          btn.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div className="wrap head">
        <div onClick={() => toggle(false)}>
          <Brand />
        </div>
        <nav aria-label="Main" id="nav" className={open ? "opened" : ""}>
          {[
            ...nav,
            ["Education", "/education/"],
            ["Credentials", "/certifications/"],
            ["Résumé", "/resume/"],
            ["Contact", "/contact/"],
          ].map(([label, url], i) => (
            <Link
              className={i >= nav.length ? "extra" : ""}
              aria-current={
                (url === "/" ? path === url : (path + "/").startsWith(url))
                  ? "page"
                  : undefined
              }
              key={label}
              href={url}
              onClick={() => toggle(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="headButtons">
          <button
            onClick={changeTheme}
            aria-label={"Switch to " + (dark ? "light" : "dark") + " theme"}
            className="round"
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <Link
            href="/contact/"
            className="btn primary talk"
            onClick={() => toggle(false)}
          >
            <Mail />
            Let’s talk
          </Link>
          <button
            className="hamburger round"
            ref={btn}
            aria-expanded={open}
            aria-controls="nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="hero wrap">
      <div className="heroText">
        {person.available && (
          <span className="work">
            <i />
            {person.available}
          </span>
        )}
        <h1>
          {person.name.split(" ")[0]}
          <br />
          {person.name.split(" ").slice(1).join(" ")}
          <span>.</span>
        </h1>
        <div className="role">
          <strong>{person.title}</strong>
          <span>
            <MapPin />
            {person.location}
          </span>
        </div>
        <p>{person.intro}</p>
        <div className="ctas">
          <Link href="/projects/" className="btn primary">
            <Layers />
            View projects
          </Link>
          <Link href="/resume/" className="btn">
            <FileText />
            View résumé
          </Link>
        </div>
        <Socials />
      </div>
      <div className="portrait">
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <clipPath id="portrait-frame" clipPathUnits="objectBoundingBox">
              <path d="M.09 0 H.91 V.52 A.41 .41 0 0 1 .09 .52Z" />
            </clipPath>
            <clipPath id="silhouette" clipPathUnits="objectBoundingBox">
              <path
                transform="scale(.00085034 .00078125)"
                d="M0 1280L10 1090 Q19 1008 95 910 Q305 767 407 732 L436 656 L436 618 Q417 577 412 540 Q386 536 392 509 Q370 424 377 399 Q383 391 400 407 Q379 272 397 229 Q464 97 577 108 Q723 106 775 204 Q811 260 787 412 Q808 395 808 415 L790 504 Q787 548 764 548 L750 627 L750 651 L787 732 Q901 770 1101 923 Q1171 1055 1176 1190 L1176 1280Z"
              />
            </clipPath>
          </defs>
        </svg>
        <div className="orb" />
        <div className="orbit" />
        <div className="dots" />
        <div className="cut">
          <img
            src={person.photo}
            width={1176}
            height={1280}
            fetchPriority="high"
            alt={person.name}
          />
        </div>
        {["react", "typescript", "nodedotjs"].map((t, i) => (
          <motion.div
            key={t}
            className={"float tile" + i}
            aria-hidden="true"
            animate={reduce ? {} : { y: [0, -6, 0] }}
            transition={{ duration: 4 + i / 2, repeat: 0, ease: "easeInOut" }}
          >
            <img src={"/icons/" + t + ".svg"} alt="" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
export function Top() {
  return (
    <a className="round" aria-label="Back to top" href="#top">
      <ChevronUp />
    </a>
  );
}
export function Print() {
  return (
    <button type="button" className="btn" onClick={() => window.print()}>
      Print résumé
    </button>
  );
}
