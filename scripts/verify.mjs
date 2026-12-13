import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
const root = "out";
const pages = fs
  .readdirSync(root, { recursive: true })
  .filter(
    (f) =>
      f.endsWith("index.html") &&
      !f.startsWith("pixelslim/") &&
      !f.startsWith("_") &&
      !f.startsWith("404/"),
  );
let n = 0;
const titles = new Set();
for (const file of pages) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title?.includes("Wisdom Etarigbenu"), file + " " + title);
  assert.ok(!titles.has(title), file);
  titles.add(title);
  for (const marker of [
    'rel="canonical"',
    'name="description"',
    'property="og:image"',
    'name="robots" content="noindex',
    "application/ld+json",
    "<h1",
  ])
    assert.ok(html.includes(marker), marker + " in " + file);
  for (const m of html.matchAll(
    /<script type="application\/ld\+json">([^<]*)<\/script>/g,
  ))
    JSON.parse(m[1]);
  for (const m of html.matchAll(/ (href|src)="(\/[^"]+)"/g)) {
    const target = decodeURIComponent(m[2].split(/[?#]/)[0]);
    assert.ok(
      fs.existsSync(
        path.join(root, target, target.endsWith("/") ? "index.html" : ""),
      ),
      file + " " + target,
    );
    n++;
  }
}
const home = fs.readFileSync("out/index.html", "utf8");
const jsSize = [...home.matchAll(/<script src="([^"]+\.js)"/g)].reduce(
  (a, m) =>
    a +
    gzipSync(fs.readFileSync(path.join(root, decodeURIComponent(m[1])))).length,
  0,
);
console.log({
  pages: pages.length,
  n,
  jsSize,
  homeBytes: Buffer.byteLength(home),
});
