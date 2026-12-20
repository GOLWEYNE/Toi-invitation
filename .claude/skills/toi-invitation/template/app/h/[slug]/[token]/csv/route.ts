// Guest list download for hosts (opens in Excel). Same secret token as the host page.
import { getEvent, listRsvps } from "@/lib/store";
import { tokenMatches } from "@/lib/security";

type Ctx = { params: Promise<{ slug: string; token: string }> };

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("ru-RU", { timeZone: "Asia/Almaty", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** Quote every cell; neutralise values Excel would treat as formulas. */
const cell = (v: string | number) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET(_req: Request, { params }: Ctx) {
  const { slug, token } = await params;
  const ev = await getEvent(slug);
  if (!ev || !tokenMatches(token, ev.host_token)) return new Response("Not found", { status: 404 });
  const rsvps = await listRsvps(ev.id);

  const rows: (string | number)[][] = [
    ["Аты-жөні (Имя)", "Жауап (Ответ)", "Адам саны (Человек)", "Басқа қаладан (Из другого города)", "Хабарлама (Сообщение)", "Уақыты (Время)"],
    ...[...rsvps].reverse().map((r) => [
      r.name,
      r.status === "no" ? "Келмейді (Не придёт)" : "Келеді (Придёт)",
      r.guests,
      r.status !== "no" && r.from_city ? "Иә (Да)" : "",
      r.comment ?? "",
      fmt(r.created_at),
    ]),
    [],
    ["Барлығы келеді (Всего придут)", "", rsvps.reduce((n, r) => n + r.guests, 0)],
  ];
  // BOM so Excel reads Kazakh/Russian letters; ";" is the separator Excel expects with KZ/RU settings.
  const body = "\uFEFF" + rows.map((r) => r.map(cell).join(";")).join("\r\n") + "\r\n";
  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slug}-qonaqtar.csv"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
      "Referrer-Policy": "no-referrer",
    },
  });
}
