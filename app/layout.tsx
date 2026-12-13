import "./style.css";
import localFont from "next/font/local";
import Link from "next/link";
import Script from "next/script";
import { Header, Top, Brand } from "@/components/shell";
import { Socials } from "@/components/common";
import { base, paths } from "@/content/routes";
import { person } from "@/content/profile";
import type { Metadata } from "next";
const sans = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(base),
  icons: { icon: "/we.svg" },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_VERIFICATION
      ? { "msvalidate.01": process.env.BING_VERIFICATION }
      : {},
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('wisdom-theme')==='dark'?'dark':'light'}catch{}",
          }}
        />
      </head>
      <body id="top" className={sans.className}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div className="foot">
              <div>
                <Brand />
                <p>
                  {person.name} · {person.title}
                </p>
                <Socials />
              </div>
              <nav aria-label="Footer">
                {Object.keys(paths)
                  .filter((k) => k && !k.includes("/") && k !== "privacy")
                  .map((k) => (
                    <Link key={k} href={"/" + k + "/"}>
                      {paths[k][0]}
                    </Link>
                  ))}
                <a href={person.resume} download data-umami-event="Download CV">
                  Download CV
                </a>
              </nav>
              <div className="break-all">
                <a href={"mailto:" + person.email}>{person.email}</a>
                <p>{person.location}</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 bottom">
              <span>
                © {new Date().getFullYear()} {person.name}
              </span>
              <Link href="/privacy/">Privacy</Link>
              <Top />
            </div>
          </div>
        </footer>
        {process.env.NEXT_PUBLIC_UMAMI_SITE_ID && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_SITE_ID}
          />
        )}
      </body>
    </html>
  );
}
