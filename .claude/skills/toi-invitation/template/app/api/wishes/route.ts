import { addWish, deleteWish, getEvent, recentCount } from "@/lib/store";
import { clean, hasLink, ipHash, json, looksLikeBot, readBody, sameOrigin, tokenMatches } from "@/lib/security";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "forbidden" }, 403);
  const b = await readBody(req);
  if (!b) return json({ error: "invalid" }, 400);
  if (looksLikeBot(b)) return json({ ok: true });

  const ev = await getEvent(String(b.slug ?? ""));
  if (!ev) return json({ error: "notfound" }, 404);
  const name = clean(b.name, 2, 80);
  const message = clean(b.message, 2, 500);
  if (!name || !message) return json({ error: "invalid" }, 400);
  if (hasLink(name) || hasLink(message)) return json({ error: "link" }, 400);

  const ip = ipHash(req);
  if ((await recentCount("wishes", ev.id, ip, 10)) >= 3) return json({ error: "rate" }, 429);
  const wish = await addWish(ev.id, name, message, ip);
  return json({ ok: true, wish });
}

// Hosts only: needs the event's secret host token.
export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return json({ error: "forbidden" }, 403);
  const b = await readBody(req);
  if (!b) return json({ error: "invalid" }, 400);
  const ev = await getEvent(String(b.slug ?? ""));
  if (!ev || !tokenMatches(String(b.token ?? ""), ev.host_token)) return json({ error: "forbidden" }, 403);
  const ok = await deleteWish(ev.id, String(b.id ?? ""));
  return ok ? json({ ok: true }) : json({ error: "notfound" }, 404);
}
