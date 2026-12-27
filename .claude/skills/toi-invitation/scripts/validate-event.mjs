#!/usr/bin/env node
// Validates an event JSON before preview/publish. No dependencies.
// Usage: node scripts/validate-event.mjs path/to/event.json
// Exit 0 = OK (warnings may print), 1 = errors.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = ["wedding", "sundet", "mereitoi", "qyz_uzatu", "tusaukeser", "besik_toi", "syrga_salu", "kudalyq", "tugan_kun", "as"];
const THEMES = ["altyn", "aspan", "ornek", "gul", "aq", "dala", "balapan", "tynysh", "saray", "batyr", "gulzar", "ayly", "mangi"];
const VIP = ["saray", "batyr", "gulzar", "ayly", "mangi"]; // full-screen AI scene designs
// Which designs suit which event (same as template/lib/themes.ts and DESIGN.md).
const SUITS = {
  altyn: ["wedding", "mereitoi", "kudalyq", "syrga_salu", "qyz_uzatu"],
  ornek: ["qyz_uzatu", "kudalyq", "syrga_salu", "mereitoi", "sundet"],
  gul: ["wedding", "qyz_uzatu", "syrga_salu", "tugan_kun"],
  aq: ["wedding", "tugan_kun", "mereitoi", "as"],
  aspan: ["besik_toi", "wedding", "tugan_kun", "mereitoi"],
  dala: ["sundet", "tusaukeser", "mereitoi", "kudalyq"],
  balapan: ["tusaukeser", "besik_toi", "tugan_kun", "sundet"],
  tynysh: ["as"],
  saray: ["wedding", "qyz_uzatu", "kudalyq", "mereitoi", "syrga_salu", "sundet"],
  batyr: ["sundet", "mereitoi", "tusaukeser", "tugan_kun"],
  gulzar: ["wedding", "qyz_uzatu", "syrga_salu", "tugan_kun", "kudalyq", "besik_toi"],
  ayly: ["besik_toi", "tusaukeser", "tugan_kun", "wedding", "mereitoi"],
  mangi: ["as"],
};
const RESERVED = ["templates", "api", "h"]; // app routes, can't be invitation links
const PHOTO_EXT = [".jpg", ".jpeg", ".png", ".webp"];
const MUSIC_EXT = [".mp3", ".m4a", ".ogg", ".wav"];
const PLACEHOLDER = /(TODO|TBD|lorem|ipsum|xxx|\?\?\?|\[.*?\]|<.*?>)/i;

export function validateEvent(ev, baseDir = process.cwd()) {
  const errors = [], warnings = [];
  const err = (m) => errors.push(m), warn = (m) => warnings.push(m);
  const str = (v) => typeof v === "string" && v.trim().length > 0;

  if (!ev || typeof ev !== "object") return { errors: ["File is not a JSON object"], warnings };

  const known = ["slug","type","theme","languages","names","date","time","utc_offset","greeting","venue","hosts","thank_you","photo","music","scene","gather_time","program","dress_code","gallery"];
  for (const k of Object.keys(ev)) if (!known.includes(k)) warn(`Unknown field "${k}" (ignored)`);

  if (!/^[a-z0-9][a-z0-9-]{2,40}$/.test(ev.slug ?? "")) err("slug: 3-41 chars, lowercase latin letters, digits, dashes (e.g. aruzhan-dauren)");
  else if (RESERVED.includes(ev.slug) || ev.slug.startsWith("demo-")) err(`slug: "${ev.slug}" is reserved, pick another`);
  if (!TYPES.includes(ev.type)) err(`type: one of ${TYPES.join(", ")}`);
  if (!THEMES.includes(ev.theme)) err(`theme: one of ${THEMES.join(", ")}`);
  else if (ev.type === "as" && !SUITS[ev.theme].includes("as")) err('theme: for an ас use a calm design: "tynysh", "mangi" (VIP) or "aq". Festive designs are not appropriate');
  else if (TYPES.includes(ev.type) && !SUITS[ev.theme].includes(ev.type)) {
    const fit = THEMES.filter((t) => SUITS[t].includes(ev.type)).join(", ");
    warn(`theme: "${ev.theme}" isn't one of the designs made for ${ev.type} (${fit}). Fine if the user chose it`);
  }
  if (ev.type === "as" && ev.music) warn("music: an ас is usually without music. Use it only if the family asked (quiet, no festive songs)");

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

  // Optional: guest arrival time, program, dress code
  const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
  if (ev.gather_time != null) {
    if (!HHMM.test(ev.gather_time)) err("gather_time: HH:MM (24h)");
    else if (tOk && ev.gather_time >= ev.time) err("gather_time: must be before the start time");
  }
  if (ev.program != null) {
    if (!Array.isArray(ev.program) || ev.program.length === 0) err('program: list like [{"time":"18:00","text":{"kk":"..."}}]');
    else {
      if (ev.program.length > 12) err("program: max 12 items");
      ev.program.forEach((p, i) => {
        if (!HHMM.test(p?.time ?? "")) err(`program[${i}].time: HH:MM (24h)`);
        if (!p?.text || typeof p.text !== "object") return err(`program[${i}].text: object like {"kk": "...", "ru": "..."}`);
        for (const l of langs) if (!str(p.text[l])) err(`program[${i}].text.${l}: required because languages includes "${l}"`);
        for (const [l, v] of Object.entries(p.text)) {
          if (typeof v === "string" && v.length > 120) err(`program[${i}].text.${l}: max 120 characters`);
          if (typeof v === "string" && PLACEHOLDER.test(v)) err(`program[${i}].text.${l}: looks like placeholder text`);
        }
      });
      const ts = ev.program.map((p) => p?.time ?? "");
      if (ts.some((t, i) => i > 0 && t < ts[i - 1])) warn("program: times are not in order (fine only if it goes past midnight)");
    }
  }
  if (ev.dress_code != null) {
    const dc = ev.dress_code;
    if (typeof dc !== "object" || !dc.text || typeof dc.text !== "object") err('dress_code: {"text": {"kk": "..."}, "colors": ["#e8dcc8"]}');
    else {
      for (const l of langs) if (!str(dc.text[l])) err(`dress_code.text.${l}: required because languages includes "${l}"`);
      for (const [l, v] of Object.entries(dc.text)) if (typeof v === "string" && v.length > 300) err(`dress_code.text.${l}: max 300 characters`);
      if (dc.colors != null) {
        if (!Array.isArray(dc.colors) || dc.colors.length > 6) err("dress_code.colors: list of up to 6 colours");
        else dc.colors.forEach((c, i) => { if (!/^#[0-9a-fA-F]{6}$/.test(c)) err(`dress_code.colors[${i}]: hex colour like #e8dcc8`); });
      }
    }
  }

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
    if (ev[key] == null || ev[key] === "") return; // optional
    if (!str(ev[key])) return err(`${key}: path to the user's own file`);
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
  media("scene", PHOTO_EXT, 3, 0.4); // full-screen background: compress to ~900x1600 webp
  if (ev.scene && !VIP.includes(ev.theme)) warn(`scene: only VIP designs (${VIP.join(", ")}) show a scene; it is ignored for "${ev.theme}"`);
  if (ev.gallery != null) {
    if (!Array.isArray(ev.gallery) || ev.gallery.length > 2) err("gallery: list of up to 2 pictures");
    else ev.gallery.forEach((g, i) => {
      if (!str(g)) return err(`gallery[${i}]: path to a picture`);
      if (/^https?:/.test(g)) return;
      if (!PHOTO_EXT.includes(path.extname(g).toLowerCase())) err(`gallery[${i}]: use ${PHOTO_EXT.join(", ")}`);
      if (!fs.existsSync(path.resolve(baseDir, g))) err(`gallery[${i}]: file not found: ${g}`);
    });
  }
  if (!ev.photo) warn("photo: none, the cover shows the design's ornament instead (and the WhatsApp preview has no picture)");
  if (!ev.music && ev.type !== "as") warn("music: none, the page will be silent (no music button)");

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
