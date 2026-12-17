import { getEvent, recentCount, saveRsvp } from "@/lib/store";
import { clean, ipHash, json, looksLikeBot, readBody, sameOrigin } from "@/lib/security";
import type { RsvpStatus } from "@/lib/types";

const STATUSES: RsvpStatus[] = ["yes", "yes_spouse", "no"];

// Write-only: there is intentionally no GET. Guests cannot read RSVPs.
export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "forbidden" }, 403);
  const b = await readBody(req);
  if (!b) return json({ error: "invalid" }, 400);
  if (looksLikeBot(b)) return json({ ok: true }); // pretend success, store nothing

  const ev = await getEvent(String(b.slug ?? ""));
  if (!ev) return json({ error: "notfound" }, 404);
  const name = clean(b.name, 2, 80);
  const status = b.status as RsvpStatus;
  if (!name || !STATUSES.includes(status)) return json({ error: "invalid" }, 400);

  const ip = ipHash(req);
  if ((await recentCount("rsvps", ev.id, ip, 10)) >= 5) return json({ error: "rate" }, 429);
  const result = await saveRsvp(ev.id, name, status, ip);
  return json({ ok: true, result });
}
