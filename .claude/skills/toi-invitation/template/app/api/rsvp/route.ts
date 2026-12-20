import { getEvent, recentCount, saveRsvp } from "@/lib/store";
import { clean, hasLink, ipHash, json, looksLikeBot, readBody, sameOrigin } from "@/lib/security";
import { MAX_PARTY, type RsvpStatus } from "@/lib/types";

// "yes_spouse" is kept only so older forms still work; new forms send "yes" + guests.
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

  let guests = 0;
  if (status === "yes_spouse") guests = 2;
  else if (status === "yes") {
    guests = b.guests == null ? 1 : Number(b.guests);
    if (!Number.isInteger(guests) || guests < 1 || guests > MAX_PARTY) return json({ error: "invalid" }, 400);
  }

  let comment: string | null = null;
  if (typeof b.comment === "string" && b.comment.trim()) {
    comment = clean(b.comment, 1, 300);
    if (!comment) return json({ error: "invalid" }, 400);
    if (hasLink(comment)) return json({ error: "link" }, 400);
  }

  const ip = ipHash(req);
  if ((await recentCount("rsvps", ev.id, ip, 10)) >= 5) return json({ error: "rate" }, 429);
  const result = await saveRsvp(ev.id, { name, status, guests, from_city: status !== "no" && b.from_city === true, comment }, ip);
  return json({ ok: true, result });
}
