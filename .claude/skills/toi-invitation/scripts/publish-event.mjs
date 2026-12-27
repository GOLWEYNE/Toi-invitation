#!/usr/bin/env node
// Publishes one event: validates, uploads photo+music, saves the record, prints guest + host links.
// Usage: node scripts/publish-event.mjs <event.json> [--preview] [--new-token]
// --preview always uses the local store (run the app with STORE=local to view it).
// Mode: if template/.env.local (or env) has SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY -> Supabase.
//       otherwise -> local preview store (template/.data/db.json + template/public/media/<slug>/).
// Env: SITE_URL (e.g. https://toi.vercel.app) for printed links; default http://localhost:3000
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { validateEvent } from "./validate-event.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(here, "../template");

// Load template/.env.local without dependencies
const envFile = path.join(appDir, ".env.local");
if (fs.existsSync(envFile)) for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}

const file = process.argv[2];
const newToken = process.argv.includes("--new-token");
if (!file) { console.error("Usage: node publish-event.mjs <event.json> [--new-token]"); process.exit(1); }
const baseDir = path.dirname(path.resolve(file));
const ev = JSON.parse(fs.readFileSync(file, "utf8"));

const { errors, warnings } = validateEvent(ev, baseDir);
warnings.forEach((w) => console.log(`WARN  ${w}`));
if (errors.length) { errors.forEach((e) => console.log(`ERROR ${e}`)); process.exit(1); }

const preview = process.argv.includes("--preview");
const SB = preview ? "" : process.env.SUPABASE_URL, KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const SITE = (preview ? "http://localhost:3000" : process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp",
  ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".ogg": "audio/ogg", ".wav": "audio/wav" };

async function putMedia(key, src = ev[key]) {
  if (!src) return undefined; // photo and music are optional
  if (/^https?:\/\//.test(src)) return src;
  const abs = path.resolve(baseDir, src);
  const ext = path.extname(abs).toLowerCase();
  const hash = crypto.createHash("sha1").update(fs.readFileSync(abs)).digest("hex").slice(0, 8);
  const name = `${key}-${hash}${ext}`;
  if (SB) {
    const r = await fetch(`${SB}/storage/v1/object/media/${ev.slug}/${name}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${KEY}`, apikey: KEY, "Content-Type": MIME[ext], "x-upsert": "true", "cache-control": "31536000" },
      body: fs.readFileSync(abs),
    });
    if (!r.ok) throw new Error(`Upload ${key} failed: ${r.status} ${await r.text()}`);
    return `${SB}/storage/v1/object/public/media/${ev.slug}/${name}`;
  }
  const dir = path.join(appDir, "public", "media", ev.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(abs, path.join(dir, name));
  return `/media/${ev.slug}/${name}`;
}

const token = () => crypto.randomBytes(18).toString("base64url");

async function main() {
  const data = { ...ev, utc_offset: ev.utc_offset ?? "+05:00", photo: await putMedia("photo"), music: await putMedia("music"), scene: await putMedia("scene"),
    gallery: ev.gallery && await Promise.all(ev.gallery.map((src, i) => putMedia(`gallery${i + 1}`, src))) };
  let hostToken;
  if (SB) {
    const h = { Authorization: `Bearer ${KEY}`, apikey: KEY, "Content-Type": "application/json" };
    const ex = await (await fetch(`${SB}/rest/v1/events?slug=eq.${ev.slug}&select=host_token`, { headers: h })).json();
    hostToken = !newToken && ex?.[0]?.host_token ? ex[0].host_token : token();
    const r = await fetch(`${SB}/rest/v1/events?on_conflict=slug`, {
      method: "POST",
      headers: { ...h, Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ slug: ev.slug, host_token: hostToken, data, updated_at: new Date().toISOString() }),
    });
    if (!r.ok) throw new Error(`Save failed: ${r.status} ${await r.text()}`);
  } else {
    const dbFile = path.join(appDir, ".data", "db.json");
    fs.mkdirSync(path.dirname(dbFile), { recursive: true });
    const db = fs.existsSync(dbFile) ? JSON.parse(fs.readFileSync(dbFile, "utf8")) : { events: [], rsvps: [], wishes: [] };
    const old = db.events.find((e) => e.slug === ev.slug);
    hostToken = !newToken && old ? old.host_token : token();
    if (old) Object.assign(old, { host_token: hostToken, data });
    else db.events.push({ id: crypto.randomUUID(), slug: ev.slug, host_token: hostToken, data });
    fs.writeFileSync(dbFile, JSON.stringify(db, null, 2));
  }
  console.log(`\nPublished (${SB ? "Supabase" : "local preview store"}).`);
  console.log(`Guest link: ${SITE}/${ev.slug}`);
  console.log(`Host link (private, do not share with guests): ${SITE}/h/${ev.slug}/${hostToken}`);
}
main().catch((e) => { console.error(`ERROR ${e.message}`); process.exit(1); });
