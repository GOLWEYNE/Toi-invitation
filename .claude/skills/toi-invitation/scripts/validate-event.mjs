#!/usr/bin/env node
// Validates an event JSON before preview/publish. No dependencies.
// Usage: node scripts/validate-event.mjs path/to/event.json
// Exit 0 = OK (warnings may print), 1 = errors.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = ["wedding", "sundet", "mereitoi", "qyz_uzatu", "tusaukeser", "besik_toi", "syrga_salu", "kudalyq", "tugan_kun"];
const THEMES = ["altyn", "aspan"];
const PHOTO_EXT = [".jpg", ".jpeg", ".png", ".webp"];
const MUSIC_EXT = [".mp3", ".m4a", ".ogg", ".wav"];
const PLACEHOLDER = /(TODO|TBD|lorem|ipsum|xxx|\?\?\?|\[.*?\]|<.*?>)/i;

export function validateEvent(ev, baseDir = process.cwd()) {
  const errors = [], warnings = [];
  const err = (m) => errors.push(m), warn = (m) => warnings.push(m);
  const str = (v) => typeof v === "string" && v.trim().length > 0;

  if (!ev || typeof ev !== "object") return { errors: ["File is not a JSON object"], warnings };

  const known = ["slug","type","theme","languages","names","date","time","utc_offset","greeting","venue","hosts","thank_you","photo","music"];
  for (const k of Object.keys(ev)) if (!known.includes(k)) warn(`Unknown field "${k}" (ignored)`);

  if (!/^[a-z0-9][a-z0-9-]{2,40}$/.test(ev.slug ?? "")) err("slug: 3-41 chars, lowercase latin letters, digits, dashes (e.g. aruzhan-dauren)");
  if (!TYPES.includes(ev.type)) err(`type: one of ${TYPES.join(", ")}`);
  if (!THEMES.includes(ev.theme)) err(`theme: one of ${THEMES.join(", ")}`);

  const langs = Array.isArray(ev.languages) ? ev.languages : [];
  if (!langs.includes("kk")) err('languages: must include "kk"');
  if (langs.some((l) => !["kk", "ru"].includes(l))) err('languages: only "kk" and "ru"');

  if (!str(ev.names)) err("names: required (shown on the cover)");
  else if (ev.names.length > 60) err("names: max 60 characters");

  // Date/time
  const dOk = /^\d{4}-\d{2}-\d{2}$/.test(ev.date ?? "");
  const tOk = /^([01]\d|2[0-3]):[0-5]\d$/.test(ev.time ?? "");
  const off = ev.utc_offset ?? "+05:00";
  if (!dOk) err("date: YYYY-MM-DD");
  if (!tOk) err("time: HH:MM (24h)");
  if (!/^[+-]\d{2}:\d{2}$/.test(off)) err("utc_offset: like +05:00");
  if (dOk && tOk) {
    const at = new Date(`${ev.date}T${ev.time}:00${off}`);
    if (isNaN(at)) err("date: not a real calendar date");
    else if (at < new Date()) warn("date/time is in the past: page will show the thank-you message");
    else if (at - new Date() > 2 * 365 * 864e5) warn("date is more than 2 years ahead: check the year");
    const [y, m, d] = ev.date.split("-").map(Number);
    const chk = new Date(Date.UTC(y, m - 1, d));
    if (chk.getUTCMonth() !== m - 1 || chk.getUTCDate() !== d) err("date: day does not exist in that month");
  }

  // Texts per language
  const textField = (name, required) => {
    const t = ev[name];
    if (t == null) { if (required) err(`${name}: required`); return; }
    if (typeof t !== "object") return err(`${name}: object like {"kk": "...", "ru": "..."}`);
    for (const l of langs) if (!str(t[l])) err(`${name}.${l}: required because languages includes "${l}"`);
    for (const [l, v] of Object.entries(t)) {
      if (typeof v === "string" && PLACEHOLDER.test(v)) err(`${name}.${l}: looks like placeholder text`);
      if (typeof v === "string" && v.length > 700) err(`${name}.${l}: max 700 characters`);
    }
  };
  textField("greeting", true);
  textField("hosts", true);
  textField("thank_you", false);
  if (ev.thank_you == null) warn("thank_you: not set, a default thank-you will be shown after the event");

  // Venue
  const v = ev.venue ?? {};
  if (!str(v.name)) err("venue.name: required");
  if (!str(v.address)) err("venue.address: required");
  try {
    const u = new URL(v.gis_url);
    if (u.protocol !== "https:" || !/(^|\.)2gis\.(kz|ru|com)$/.test(u.hostname)) err("venue.gis_url: must be an https 2gis.kz / go.2gis.com link");
    else if (/^\/[a-z]+\/?$/.test(u.pathname)) warn("venue.gis_url: points to a city, not a place. Ask for the exact 2GIS share link");
  } catch { err("venue.gis_url: required, a valid 2GIS link"); }

  for (const k of ["names", "venue.name", "venue.address"]) {
    const val = k.split(".").reduce((o, p) => o?.[p], ev);
    if (typeof val === "string" && PLACEHOLDER.test(val)) err(`${k}: looks like placeholder text`);
  }

  // Media files
  const media = (key, exts, maxMb, warnMb) => {
    if (!str(ev[key])) return err(`${key}: required (path to the user's own file)`);
    if (/^https?:\/\//.test(ev[key])) return; // already uploaded
    const p = path.resolve(baseDir, ev[key]);
    if (!fs.existsSync(p)) return err(`${key}: file not found: ${p}`);
    if (!exts.includes(path.extname(p).toLowerCase())) err(`${key}: use ${exts.join(", ")}`);
    const mb = fs.statSync(p).size / 1048576;
    if (mb > maxMb) err(`${key}: ${mb.toFixed(1)} MB, max ${maxMb} MB. Compress it first`);
    else if (mb > warnMb) warn(`${key}: ${mb.toFixed(1)} MB, pages load faster under ${warnMb} MB`);
  };
  media("photo", PHOTO_EXT, 5, 0.6); // WhatsApp previews are unreliable above ~600 KB
  media("music", MUSIC_EXT, 15, 6);

  return { errors, warnings };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const file = process.argv[2];
  if (!file) { console.error("Usage: node validate-event.mjs <event.json>"); process.exit(1); }
  let ev;
  try { ev = JSON.parse(fs.readFileSync(file, "utf8")); }
  catch (e) { console.error(`ERROR: cannot read JSON: ${e.message}`); process.exit(1); }
  const { errors, warnings } = validateEvent(ev, path.dirname(path.resolve(file)));
  warnings.forEach((w) => console.log(`WARN  ${w}`));
  errors.forEach((e) => console.log(`ERROR ${e}`));
  console.log(errors.length ? `\n${errors.length} error(s). Fix before publishing.` : "\nOK: event is valid.");
  process.exit(errors.length ? 1 : 0);
}
