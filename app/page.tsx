import { Hero } from "@/components/shell";
import { Card } from "@/components/common";
import {
  Skills,
  Timeline,
  Education,
  Certificates,
  Writing,
} from "@/components/sections";
import { projects } from "@/content/projects";
import { articles, person } from "@/content/profile";
import { meta, schema } from "@/content/routes";
import Link from "next/link";
import { LayoutGrid, Mail } from "lucide-react";
export const metadata = meta();
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema("") }}
      />
      <Hero />
      <section className="band" id="projects">
        <div className="wrap blockSection">
          <div className="sectionHead">
            <h2>
              Featured projects<span>.</span>
            </h2>
            <Link className="textlink" href="/projects/">
              <LayoutGrid size={17} />
              View all projects
            </Link>
          </div>
          <div className="cards">
            {projects
              .filter((p) => p.featured)
              .map((p) => (
                <Card p={p} key={p.slug} />
              ))}
          </div>
        </div>
      </section>
      <section className="wrap blockSection split">
        <h2>
          About me<span>.</span>
        </h2>
        <div>
          <p className="lead">{person.bio[0]}</p>
          <p>
            I’m {person.name}, a {person.title.toLowerCase()} with{" "}
            {person.years} years of development experience. {person.bio[2]}
          </p>
          <Link href="/about/" className="textlink">
            More about me
          </Link>
        </div>
      </section>
      <section className="band">
        <div className="wrap blockSection">
          <div className="sectionHead">
            <h2>
              My toolkit<span>.</span>
            </h2>
            <Link className="textlink" href="/skills/">
              Explore skills
            </Link>
          </div>
          <Skills />
        </div>
      </section>
      <section className="wrap blockSection split">
        <div>
          <h2>
            Experience<span>.</span>
          </h2>
          <Timeline />
        </div>
        <div>
          <h2>
            Education<span>.</span>
          </h2>
          <Education />
          <h2 className="mt-10">
            Certifications<span>.</span>
          </h2>
          <Certificates />
        </div>
      </section>
      {articles.length > 0 && (
        <section className="wrap blockSection">
          <h2>Recent articles</h2>
          <Writing />
        </section>
      )}
      <div className="callout">
        <div className="wrap sectionHead">
          <div>
            <h2>Let’s work together.</h2>
            <p>Available for on-site and remote work.</p>
          </div>
          <Link href="/contact/" className="btn">
            <Mail />
            Get in touch
          </Link>
        </div>
      </div>
    </>
  );
}
