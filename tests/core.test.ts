import { test } from "node:test";
import assert from "node:assert/strict";
import { projects } from "../content/projects";
import { months } from "../content/profile";
import { paths, schema, meta } from "../content/routes";
import { POST } from "../app/api/contact/route";
test("catalog is unique and complete", () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const p of projects) {
    assert.ok(paths["projects/" + p.slug]);
    if (p.kind === "Client-commissioned") {
      assert.equal(p.brief, undefined);
      assert.equal(p.story, undefined);
    }
  }
});
test("internship duration includes start and end months", () =>
  assert.equal(months("2025-09", "2025-11"), 3));
test("all public records have parseable JSON-LD and distinct titles", () => {
  for (const k of Object.keys(paths))
    assert.ok(JSON.parse(schema(k))["@graph"].length);
  assert.equal(
    new Set(Object.keys(paths).map((k) => meta(k).title)).size,
    Object.keys(paths).length,
  );
});
test("contact API fails closed, validates and handles upstream failures", async () => {
  const old = { ...process.env },
    original = global.fetch;
  try {
    delete process.env.RESEND_API_KEY;
    const origin = "https://example.org";
    const send = (body: object, from = origin) =>
      POST(
        new Request(origin + "/api/contact/", {
          method: "POST",
          headers: { origin: from, "content-type": "application/json" },
          body: JSON.stringify(body),
        }),
      );
    assert.equal((await send({})).status, 503);
    Object.assign(process.env, {
      SITE_URL: origin,
      RESEND_API_KEY: "test",
      CONTACT_FROM: "test",
      CONTACT_TO: "test",
      TURNSTILE_SECRET: "",
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: "",
    });
    assert.equal((await send({}, "https://example.net")).status, 403);
    assert.equal((await send({ website: "trap" })).status, 400);
    const ok = {
      Name: "Test",
      Email: "test@example.org",
      Subject: "Test",
      Message: "Message for testing",
      Inquiry: "General inquiry",
    };
    global.fetch = async () => new Response("", { status: 500 });
    assert.equal((await send(ok)).status, 502);
    global.fetch = async () => Response.json({ id: "mock" });
    assert.equal((await send(ok)).status, 200);
    assert.equal((await send({ ...ok, Subject: "bad\nsubject" })).status, 400);
    assert.equal((await send({})).status, 400);
    assert.equal((await send({})).status, 429);
  } finally {
    global.fetch = original;
    process.env = old;
  }
});
