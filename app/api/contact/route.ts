import { inquiries } from "@/content/profile";
import { createHash } from "node:crypto";

const history = new Map<string, { time: number; n: number }>();
const fail = (status: number) => Response.json({ ok: false }, { status });
export async function POST(req: Request) {
  const {
    RESEND_API_KEY: token,
    CONTACT_FROM: from,
    CONTACT_TO: to,
    SITE_URL: url,
    TURNSTILE_SECRET: secret,
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: site,
  } = process.env;
  if (!token || !from || !to || !url || Boolean(site) !== Boolean(secret))
    return fail(503);
  if (
    req.headers.get("origin") !== new URL(url).origin ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return fail(403);
  if (+(req.headers.get("content-length") || "0") > 20000) return fail(413);
  const id = createHash("sha256")
    .update(
      (process.env.VERCEL ? req.headers.get("x-vercel-forwarded-for") : null) ||
        "default",
    )
    .digest("hex");
  const now = Date.now();
  for (const [k, v] of history) if (v.time < now) history.delete(k);
  const hit = history.get(id) || { time: now + 60000, n: 0 };
  if (++hit.n > 5 || history.size > 5000) return fail(429);
  history.set(id, hit);
  try {
    const reader = req.body?.getReader();
    if (!reader) return fail(400);
    let n = 0;
    const parts: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      n += value.length;
      if (n > 20000) {
        await reader.cancel();
        return fail(413);
      }
      parts.push(value);
    }
    const b = JSON.parse(Buffer.concat(parts).toString("utf8"));
    if (!b || typeof b !== "object" || b.website) return fail(400);
    const keys = [
      "Name",
      "Email",
      "Company",
      "Inquiry",
      "Subject",
      "Budget",
      "Timeline",
      "Message",
    ];
    if (
      !keys.every(
        (k) =>
          typeof (b[k] ?? "") === "string" &&
          (b[k] || "").length <= (k === "Message" ? 3500 : 150) &&
          (k === "Message" || !/[\r\n]/.test(b[k])),
      ) ||
      !b.Name?.trim() ||
      !b.Subject?.trim() ||
      !inquiries.includes(b.Inquiry) ||
      !b.Message ||
      b.Message.trim().length < 10 ||
      !/^\S+@[^@\s]+\.[^@\s]+$/.test(b.Email) ||
      /[,;<>]/.test(b.Email)
    )
      return fail(400);
    if (secret) {
      const response = b["cf-turnstile-response"];
      if (typeof response !== "string" || !response) return fail(403);
      const check = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          body: new URLSearchParams({ secret, response }),
          signal: AbortSignal.timeout(7000),
        },
      );
      const v = await check.json();
      if (!v.success || v.hostname !== new URL(url).hostname) return fail(403);
    }
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: b.Email,
        subject: "Portfolio | " + b.Subject,
        text: keys
          .filter((k) => b[k])
          .map((k) => k + " — " + b[k])
          .join("\n"),
      }),
    });
    return result.ok ? Response.json({ ok: true }) : fail(502);
  } catch (e) {
    return fail(e instanceof SyntaxError ? 400 : 502);
  }
}
