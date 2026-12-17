// Server-only data layer. Supabase when SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set,
// otherwise a local JSON file (.data/db.json) for previews. Never import from client components.
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { guestsFor, type EventRow, type Rsvp, type RsvpStatus, type Wish } from "./types";

export const usingSupabase = process.env.STORE !== "local" && !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
let sbClient: SupabaseClient | null = null;
const sb = () =>
  (sbClient ??= createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } }));
const fail = (e: unknown) => { if (e) throw new Error(String((e as { message?: string }).message ?? e)); };

// ---------- local preview store ----------
type Row<T> = T & { event_id: string; ip_hash: string };
type LocalDb = { events: EventRow[]; rsvps: Row<Rsvp>[]; wishes: Row<Wish>[] };
const DB = path.join(process.cwd(), ".data", "db.json");
const readDb = async (): Promise<LocalDb> => {
  try { const d = JSON.parse(await fs.readFile(DB, "utf8")); return { events: [], rsvps: [], wishes: [], ...d }; }
  catch { return { events: [], rsvps: [], wishes: [] }; }
};
let lock: Promise<unknown> = Promise.resolve();
function mutate<T>(fn: (db: LocalDb) => T): Promise<T> {
  const run = lock.then(async () => {
    const db = await readDb();
    const out = fn(db);
    await fs.mkdir(path.dirname(DB), { recursive: true });
    await fs.writeFile(DB, JSON.stringify(db, null, 2));
    return out;
  });
  lock = run.catch(() => {});
  return run;
}
const byNewest = <T extends { created_at: string }>(a: T, b: T) => b.created_at.localeCompare(a.created_at);

// ---------- API ----------
export async function getEvent(slug: string): Promise<EventRow | null> {
  if (!/^[a-z0-9][a-z0-9-]{2,40}$/.test(slug)) return null;
  if (usingSupabase) {
    const { data, error } = await sb().from("events").select("id,slug,host_token,data").eq("slug", slug).maybeSingle();
    fail(error);
    return data as EventRow | null;
  }
  return (await readDb()).events.find((e) => e.slug === slug) ?? null;
}

export async function listWishes(eventId: string, limit = 100): Promise<Wish[]> {
  if (usingSupabase) {
    const { data, error } = await sb().from("wishes").select("id,name,message,created_at")
      .eq("event_id", eventId).order("created_at", { ascending: false }).limit(limit);
    fail(error);
    return data ?? [];
  }
  return (await readDb()).wishes.filter((w) => w.event_id === eventId).sort(byNewest).slice(0, limit)
    .map(({ id, name, message, created_at }) => ({ id, name, message, created_at }));
}

export async function addWish(eventId: string, name: string, message: string, ipHash: string): Promise<Wish> {
  if (usingSupabase) {
    const { data, error } = await sb().from("wishes").insert({ event_id: eventId, name, message, ip_hash: ipHash })
      .select("id,name,message,created_at").single();
    fail(error);
    return data as Wish;
  }
  const w = { id: crypto.randomUUID(), name, message, created_at: new Date().toISOString() };
  await mutate((db) => db.wishes.push({ ...w, event_id: eventId, ip_hash: ipHash }));
  return w;
}

export async function deleteWish(eventId: string, id: string): Promise<boolean> {
  if (usingSupabase) {
    const { data, error } = await sb().from("wishes").delete().eq("event_id", eventId).eq("id", id).select("id");
    fail(error);
    return (data?.length ?? 0) > 0;
  }
  return mutate((db) => {
    const n = db.wishes.length;
    db.wishes = db.wishes.filter((w) => !(w.event_id === eventId && w.id === id));
    return db.wishes.length < n;
  });
}

export async function listRsvps(eventId: string): Promise<Rsvp[]> {
  if (usingSupabase) {
    const { data, error } = await sb().from("rsvps").select("id,name,status,guests,created_at")
      .eq("event_id", eventId).order("created_at", { ascending: false });
    fail(error);
    return data ?? [];
  }
  return (await readDb()).rsvps.filter((r) => r.event_id === eventId).sort(byNewest)
    .map(({ id, name, status, guests, created_at }) => ({ id, name, status, guests, created_at }));
}

/** Same name from the same device updates the earlier answer instead of adding a duplicate. */
export async function saveRsvp(eventId: string, name: string, status: RsvpStatus, ipHash: string): Promise<"created" | "updated"> {
  if (usingSupabase) {
    const { data: ex, error: e1 } = await sb().from("rsvps").select("id")
      .eq("event_id", eventId).eq("ip_hash", ipHash).ilike("name", name.replace(/[%_\\]/g, "\\$&")).limit(1);
    fail(e1);
    if (ex?.length) {
      const { error } = await sb().from("rsvps").update({ status, name }).eq("id", ex[0].id);
      fail(error);
      return "updated";
    }
    const { error } = await sb().from("rsvps").insert({ event_id: eventId, name, status, ip_hash: ipHash });
    fail(error);
    return "created";
  }
  return mutate((db) => {
    const ex = db.rsvps.find((r) => r.event_id === eventId && r.ip_hash === ipHash && r.name.toLowerCase() === name.toLowerCase());
    if (ex) { Object.assign(ex, { status, name, guests: guestsFor(status) }); return "updated" as const; }
    db.rsvps.push({ id: crypto.randomUUID(), event_id: eventId, name, status, guests: guestsFor(status), ip_hash: ipHash, created_at: new Date().toISOString() });
    return "created" as const;
  });
}

/** Rows created by this device for this event in the last `minutes`. */
export async function recentCount(table: "rsvps" | "wishes", eventId: string, ipHash: string, minutes: number): Promise<number> {
  const since = new Date(Date.now() - minutes * 60_000).toISOString();
  if (usingSupabase) {
    const { count, error } = await sb().from(table).select("id", { count: "exact", head: true })
      .eq("event_id", eventId).eq("ip_hash", ipHash).gte("created_at", since);
    fail(error);
    return count ?? 0;
  }
  const db = await readDb();
  return (db[table] as Row<{ created_at: string }>[]).filter((r) => r.event_id === eventId && r.ip_hash === ipHash && r.created_at >= since).length;
}
