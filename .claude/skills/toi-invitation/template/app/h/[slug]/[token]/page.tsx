import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import HostWishes from "@/components/HostWishes";
import { getEvent, listRsvps, listWishes } from "@/lib/store";
import { tokenMatches } from "@/lib/security";
import { shortDate } from "@/lib/i18n";

export const metadata: Metadata = { title: "Той иелері", referrer: "no-referrer", robots: { index: false, follow: false } };

type Props = { params: Promise<{ slug: string; token: string }> };

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("ru-RU", { timeZone: "Asia/Almaty", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

export default async function HostPage({ params }: Props) {
  await connection();
  const { slug, token } = await params;
  const ev = await getEvent(slug);
  if (!ev || !tokenMatches(token, ev.host_token)) notFound();
  const [rsvps, wishes] = await Promise.all([listRsvps(ev.id), listWishes(ev.id, 500)]);
  const coming = rsvps.reduce((n, r) => n + r.guests, 0);
  const fromCity = rsvps.filter((r) => r.status !== "no" && r.from_city).reduce((n, r) => n + r.guests, 0);
  const no = rsvps.filter((r) => r.status === "no").length;
  const stats: [string, number][] = [["Келетін адам", coming], ["Басқа қаладан (адам)", fromCity], ["Келмейді", no], ["Жауап саны", rsvps.length]];

  return (
    <main className="mx-auto min-h-dvh max-w-2xl bg-stone-50 p-4 pb-16 font-body text-stone-800">
      <h1 className="font-display text-3xl font-semibold">{ev.data.names}</h1>
      <p className="text-sm text-stone-500">{shortDate(ev.data.date)} · {ev.data.time} · Той иелерінің жеке беті (Страница хозяев). Бұл сілтемені қонақтарға жібермеңіз.</p>

      <section className="mt-5 grid grid-cols-2 gap-2 text-center" data-testid="host-stats">
        {stats.map(([k, v], i) => (
          <div key={k} className={`rounded-xl p-3 shadow-sm ${i === 0 ? "bg-stone-800 text-white" : "bg-white"}`}>
            <div className="text-2xl font-bold">{v}</div>
            <div className={`text-xs ${i === 0 ? "text-stone-300" : "text-stone-500"}`}>{k}</div>
          </div>
        ))}
      </section>

      <div className="mt-8 mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Қонақтар жауабы (RSVP)</h2>
        {rsvps.length > 0 && (
          <a href={`/h/${slug}/${token}/csv`} download data-testid="csv-download"
            className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm active:scale-95">
            Excel-ге жүктеу (Скачать)
          </a>
        )}
      </div>
      {rsvps.length === 0 ? <p className="text-stone-500">Әзірге жауап жоқ.</p> : (
        <ul className="divide-y rounded-xl bg-white shadow-sm" data-testid="rsvp-list">
          {rsvps.map((r) => (
            <li key={r.id} className="p-3">
              <div className="flex items-start justify-between gap-3">
                <span className="font-medium">{r.name}</span>
                <span className="text-right text-sm">
                  <span className={r.status === "no" ? "text-red-700" : "text-emerald-700"}>
                    {r.status === "no" ? "Келмейді" : `Келеді · ${r.guests} адам`}
                  </span>
                  <span className="block text-xs text-stone-400">{fmt(r.created_at)}</span>
                </span>
              </div>
              {r.status !== "no" && r.from_city && <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">Басқа қаладан</span>}
              {r.comment && <p className="mt-1 text-sm whitespace-pre-line text-stone-600">{r.comment}</p>}
            </li>
          ))}
        </ul>
      )}

      <h2 className="mt-8 mb-2 text-lg font-semibold">Тілектер ({wishes.length})</h2>
      <HostWishes slug={slug} token={token} initial={wishes} />
    </main>
  );
}
