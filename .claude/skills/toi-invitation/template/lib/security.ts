import crypto from "node:crypto";

export const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export function ipHash(req: Request) {
  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "local").trim();
  return crypto.createHash("sha256").update(`${ip}|${process.env.IP_SALT || "toi-invitation"}`).digest("hex").slice(0, 32);
}

/** Blocks cross-site form posts. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try { return new URL(origin).host === (req.headers.get("x-forwarded-host") || req.headers.get("host")); }
  catch { return false; }
}

/** Reads a small JSON body (max 4 KB). Returns null when invalid. */
export async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  const text = await req.text();
  if (text.length > 4096) return null;
  try { const b = JSON.parse(text); return b && typeof b === "object" ? b : null; } catch { return null; }
}

export function clean(v: unknown, min: number, max: number): string | null {
  if (typeof v !== "string") return null;
  const s = v.replace(/[\u0000-\u0008\u000b-\u001f\u007f<>]/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  return s.length >= min && s.length <= max ? s : null;
}

/** Honeypot field must be empty and the form must have been open for at least 2.5 s. */
export const looksLikeBot = (b: Record<string, unknown>) =>
  !!b.website || typeof b.elapsed !== "number" || b.elapsed < 2500;

export const hasLink = (s: string) => /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|ru|kz|net|org|io|xyz|top)\b)/i.test(s);

export function tokenMatches(given: string, expected: string) {
  const a = Buffer.from(given), b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
