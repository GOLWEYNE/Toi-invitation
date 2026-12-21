"use client";
import { useEffect, useRef, useState } from "react";
import { MAX_PARTY, type EventType, type Lang, type RsvpStatus, type Wish } from "@/lib/types";
import { ui as uiBase, type UIKey } from "@/lib/i18n";

const ERR: Record<string, UIKey> = { rate: "errRate", invalid: "errInvalid", link: "errLink" };
const input = "w-full rounded-2xl border border-line bg-transparent px-4 py-3 text-ink placeholder:text-muted focus:border-accent focus:outline-none";
const button = "w-full rounded-full bg-accent px-6 py-3 font-semibold text-[var(--btn-ink)] shadow-md transition active:scale-95 disabled:opacity-60";

/** Shared anti-spam bits: hidden honeypot + time since the form appeared. */
function useGuard() {
  const t0 = useRef(0);
  useEffect(() => { t0.current = performance.now(); }, []);
  const honeypot = (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
  return { honeypot, extra: (f: HTMLFormElement) => ({ website: (f.elements.namedItem("website") as HTMLInputElement)?.value ?? "", elapsed: Math.round(performance.now() - t0.current) }) };
}

async function post(url: string, body: object): Promise<{ ok?: boolean; error?: string; wish?: Wish }> {
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return await r.json();
  } catch { return { error: "network" }; }
}

type FormProps = { slug: string; lang: Lang; type: EventType; demo?: boolean };

export function WishesBox({ slug, lang, initial, type, demo }: FormProps & { initial: Wish[] }) {
  const ui = (k: UIKey, l: Lang) => uiBase(k, l, type);
  const [wishes, setWishes] = useState(initial);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  const g = useGuard();

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = ev.currentTarget, fd = new FormData(f);
    setState("busy"); setError("");
    const res: { ok?: boolean; error?: string; wish?: Wish } = demo
      ? { ok: true, wish: { id: String(Date.now()), name: String(fd.get("name")), message: String(fd.get("message")), created_at: new Date().toISOString() } }
      : await post("/api/wishes", { slug, name: fd.get("name"), message: fd.get("message"), ...g.extra(f) });
    if (res.ok) { if (res.wish) setWishes((w) => [res.wish!, ...w]); f.reset(); setState("done"); }
    else { setError(ui(ERR[res.error ?? ""] ?? "err", lang)); setState("idle"); }
  }

  return (
    <div className="text-left">
      <form onSubmit={submit} className="relative space-y-3" data-testid="wish-form">
        {g.honeypot}
        <input name="name" required minLength={2} maxLength={80} placeholder={ui("yourName", lang)} className={input} />
        <textarea name="message" required minLength={2} maxLength={500} rows={3} placeholder={ui("yourWish", lang)} className={`${input} resize-none`} />
        {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
        {state === "done" && <p className="text-sm text-accent2" role="status">{ui("wishDone", lang)}</p>}
        <button disabled={state === "busy"} className={button}>{ui("send", lang)}</button>
      </form>
      <ul className="mt-6 max-h-96 space-y-3 overflow-y-auto pr-1" data-testid="wish-list">
        {wishes.length === 0 && <li className="text-center text-sm text-muted">{ui("noWishes", lang)}</li>}
        {wishes.map((w) => (
          <li key={w.id} className="rounded-2xl border border-line p-4">
            <p className="font-display text-lg font-semibold text-accent">{w.name}</p>
            <p className="mt-1 text-sm leading-relaxed break-words whitespace-pre-line">{w.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const OPTIONS: RsvpStatus[] = ["yes", "no"];

export function RsvpForm({ slug, lang, type, demo }: FormProps) {
  const ui = (k: UIKey, l: Lang) => uiBase(k, l, type);
  const [status, setStatus] = useState<RsvpStatus | null>(null);
  const [guests, setGuests] = useState(1);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  const g = useGuard();
  const yes = status === "yes";

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (!status) return setError(ui("errInvalid", lang));
    const f = ev.currentTarget, fd = new FormData(f);
    setState("busy"); setError("");
    const res: { ok?: boolean; error?: string } = demo ? { ok: true } : await post("/api/rsvp", {
      slug, name: fd.get("name"), status, guests: yes ? guests : 0,
      from_city: yes && fd.get("from_city") === "on", comment: fd.get("comment") ?? "", ...g.extra(f),
    });
    if (res.ok) setState("done");
    else { setError(ui(ERR[res.error ?? ""] ?? "err", lang)); setState("idle"); }
  }

  if (state === "done")
    return (
      <div role="status" data-testid="rsvp-done">
        <p className="font-display text-2xl font-semibold text-accent2">{ui("rsvpDone", lang)}</p>
        <button onClick={() => setState("idle")} className="mt-3 text-sm text-muted underline">{ui("change", lang)}</button>
      </div>
    );

  const step = "grid h-11 w-11 place-items-center rounded-full border border-line text-xl text-accent disabled:opacity-40";
  return (
    <form onSubmit={submit} className="relative space-y-3 text-left" data-testid="rsvp-form">
      {g.honeypot}
      <input name="name" required minLength={2} maxLength={80} placeholder={ui("yourName", lang)} className={input} />
      <div className="grid grid-cols-2 gap-2" role="radiogroup">
        {OPTIONS.map((o) => (
          <label key={o} className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-center transition ${status === o ? "border-accent bg-accent/15" : "border-line"}`}>
            <input type="radio" name="status" value={o} checked={status === o} onChange={() => setStatus(o)} className="sr-only" />
            <span className="font-semibold">{ui(o, lang)}</span>
          </label>
        ))}
      </div>
      {yes && (
        <div className="space-y-3 rounded-2xl border border-line p-4" data-testid="rsvp-yes">
          <p className="text-sm">{ui("partySize", lang)}</p>
          <div className="flex items-center justify-center gap-6">
            <button type="button" className={step} onClick={() => setGuests((n) => Math.max(1, n - 1))} disabled={guests <= 1} aria-label={ui("less", lang)}>−</button>
            <output className="min-w-8 text-center font-display text-3xl font-bold text-accent tabular-nums" data-testid="party-size" aria-live="polite">{guests}</output>
            <button type="button" className={step} onClick={() => setGuests((n) => Math.min(MAX_PARTY, n + 1))} disabled={guests >= MAX_PARTY} aria-label={ui("more", lang)}>+</button>
          </div>
          <label className="flex cursor-pointer items-center gap-3 text-sm">
            <input type="checkbox" name="from_city" className="h-5 w-5 accent-[var(--accent)]" />
            {ui("fromCity", lang)}
          </label>
        </div>
      )}
      <div>
        <textarea name="comment" maxLength={300} rows={2} placeholder={ui("note", lang)} className={`${input} resize-none`} />
        <p className="mt-1 px-2 text-xs text-muted">{ui("noteHint", lang)}</p>
      </div>
      {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
      <button disabled={state === "busy"} className={button}>{ui("send", lang)}</button>
    </form>
  );
}
