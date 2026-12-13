import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import sharp from "sharp";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import {
  person,
  github,
  skills,
  education,
  experience,
  certificates,
  date,
  tech,
  articles,
} from "../content/profile";
import { projects } from "../content/projects";
mkdirSync("public/icons", { recursive: true });
for (const slug of Object.values(tech)) {
  const file = "node_modules/simple-icons/icons/" + slug + ".svg";
  if (existsSync(file))
    writeFileSync("public/icons/" + slug + ".svg", readFileSync(file));
  else console.warn("Missing brand icon", slug);
}
const esc = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
for (const [id, title, sub] of [
  ["profile", person.name, person.title],
  ...projects.map((p) => [p.slug, p.name, person.name + "  /  " + p.industry]),
  ...articles.map((a) => [a.slug, a.title, person.name]),
]) {
  const size = Math.min(98, Math.floor(1670 / title.length));
  const svg =
    '<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#104deb"/><circle cx="1130" cy="40" r="400" fill="#225dfb"/><circle cx="1140" cy="40" r="490" fill="none" stroke="#6090ff" stroke-width="2"/><g fill="white" font-family="DejaVu Sans,sans-serif"><text x="75" y="116" font-weight="bold" font-size="38">' +
    esc(person.brand) +
    '</text><text x="68" y="350" font-weight="bold" font-size="' +
    size +
    '">' +
    esc(title) +
    '</text><text x="76" y="455" font-size="36">' +
    esc(sub) +
    "</text></g></svg>";
  await sharp(Buffer.from(svg))
    .png()
    .toFile("public/share-" + id + ".png");
}
if (person.generateResume) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(person.name + " - " + person.title);
  pdf.setAuthor(person.name);
  const normal = await pdf.embedFont(StandardFonts.Helvetica),
    bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  let page = pdf.addPage([595, 842]),
    y = 795;
  function line(s: string, size = 10, weight = false, blue = false) {
    const font = weight ? bold : normal;
    let row = "";
    function draw() {
      if (y < 42) {
        page = pdf.addPage([595, 842]);
        y = 795;
      }
      page.drawText(row, {
        x: 42,
        y,
        font,
        size,
        color: blue ? rgb(0.07, 0.25, 0.75) : rgb(0.06, 0.11, 0.19),
      });
      y -= size * 1.34;
    }
    for (const w of s.split(" ")) {
      if (font.widthOfTextAtSize(row + " " + w, size) > 509 && row) {
        draw();
        row = "";
      }
      row += (row ? " " : "") + w;
    }
    if (row) draw();
  }
  function heading(s: string) {
    y -= 6;
    line(s, 12, true, true);
    y -= 2;
  }
  line(person.name, 23, true);
  line(
    person.title + "   /   " + person.location + "   /   " + person.arrangement,
    11,
    true,
    true,
  );
  y -= 3;
  line(person.email + "    " + github);
  line(person.linkedin);
  y -= 5;
  line(person.years + " years of development experience. " + person.intro);
  heading("Technical skills");
  for (const [group, names] of Object.entries(skills))
    line(group + "  |  " + names.join(", "), 9.5);
  heading("Experience");
  for (const e of experience) {
    line(
      e.role +
        "  |  " +
        e.company +
        "  |  " +
        date(e.start) +
        " - " +
        (e.end ? date(e.end) : "Present"),
      10,
      true,
    );
    line(e.points.join(" "));
    y -= 4;
  }
  heading("Selected projects");
  for (const p of projects) {
    line(p.name + "  /  " + p.kind + "  /  " + p.status, 10, true);
    line(p.summary + " " + p.stack.slice(0, 4).join(", ") + ".", 9.5);
    if (p.live) line(p.live, 9, false, true);
    y -= 4;
  }
  heading("Education");
  for (const e of education) {
    line(e.degree + "  |  " + e.school + "  |  " + e.year, 10, true);
    line(e.details);
  }
  heading("Course certificates");
  for (const c of certificates.filter((c) => c.status !== "In progress"))
    line([c.title, c.issuer, "Coursera"].filter(Boolean).join("  /  "));
  writeFileSync("public" + person.resume, await pdf.save());
}
