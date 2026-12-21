import type { Metadata } from "next";
import Link from "next/link";
import { DEMO_TYPES } from "@/lib/demo";
import { t, TYPE_LABEL } from "@/lib/i18n";
import { isVip, THEME_IDS, THEMES, themesFor } from "@/lib/themes";
import type { EventType, Lang, Theme } from "@/lib/types";

// Public catalogue: pick an event, see the designs made for it (live phone previews).
type Props = { searchParams: Promise<{ type?: string; lang?: string }> };

export const metadata: Metadata = { title: "Шақыру үлгілері · Дизайны приглашений" };

const TX = {
  title: { kk: "Шақыру үлгілері", ru: "Дизайны приглашений" },
  lead: {
    kk: "Тойыңызды таңдаңыз да, дизайнды қараңыз. Ұнағанын басып, толық ашыңыз. Біз оны сіздің есімдеріңізбен, күніңізбен және мекенжайыңызбен толтырамыз.",
    ru: "Выберите событие и посмотрите дизайны. Нажмите на понравившийся, чтобы открыть целиком. Мы заполним его вашими именами, датой и адресом.",
  },
  best: { kk: "Осы тойға ұсынылатын дизайндар", ru: "Рекомендуемые дизайны" },
  other: { kk: "Басқа дизайндар", ru: "Другие дизайны" },
  vip: { kk: "VIP дизайндар", ru: "VIP-дизайны" },
  vipLead: {
    kk: "Толық экранды AI-сурет, киіз үй есігі ашылатын кіріспе, алтын жазу. Қаласаңыз, сурет тек сіздің тойыңызға арнайы салынады.",
    ru: "Картина на весь экран, созданная ИИ, вступление с открывающимися дверями юрты, золотые надписи. По желанию картину нарисуем специально для вашего праздника.",
  },
  code: { kk: "Тапсырыс коды", ru: "Код для заказа" },
  asNote: {
    kk: "Асқа тек сабырлы, байсалды дизайндар ұсынылады: мерекелік анимация, шарлар мен гүлдер жоқ.",
    ru: "Для аса только спокойные, сдержанные дизайны: без праздничной анимации, шариков и цветов.",
  },
};

export default async function Catalogue({ searchParams }: Props) {
  const { type: tp, lang: l } = await searchParams;
  const lang: Lang = l === "ru" ? "ru" : "kk";
  const type: EventType = DEMO_TYPES.includes(tp as EventType) ? (tp as EventType) : "wedding";
  const fit = themesFor(type);
  const best = fit.filter((id) => !isVip(id));
  const vip = fit.filter(isVip);
  const other = type === "as" ? [] : THEME_IDS.filter((id) => !fit.includes(id) && !isVip(id) && id !== "tynysh");
  const q = (o: { type?: EventType; lang?: Lang }) => {
    const p = new URLSearchParams({ type: o.type ?? type, ...((o.lang ?? lang) === "ru" ? { lang: "ru" } : {}) });
    return `/templates?${p}`;
  };

  return (
    <main className="min-h-dvh bg-[#f6f1e8] px-4 pt-10 pb-20 text-[#2c2420]">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-semibold sm:text-5xl">{t(TX.title, lang)}</h1>
            <p className="mt-3 max-w-2xl leading-relaxed text-[#6d5f55]">{t(TX.lead, lang)}</p>
          </div>
          <nav className="flex shrink-0 overflow-hidden rounded-full border border-[#d9ccb8] text-xs font-semibold" aria-label="Тіл / Язык">
            {(["kk", "ru"] as Lang[]).map((x) => (
              <Link key={x} href={q({ lang: x })} aria-current={x === lang ? "true" : undefined}
                className={`px-3 py-1.5 ${x === lang ? "bg-[#2c2420] text-[#f6f1e8]" : "text-[#6d5f55]"}`}>{x === "kk" ? "ҚАЗ" : "РУС"}</Link>
            ))}
          </nav>
        </div>

        <nav className="mt-8 flex flex-wrap gap-2" aria-label={t(TX.title, lang)}>
          {DEMO_TYPES.map((x) => (
            <Link key={x} href={q({ type: x })} aria-current={x === type ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${x === type ? "border-[#2c2420] bg-[#2c2420] text-[#f6f1e8]" : "border-[#d9ccb8] bg-white/60 hover:border-[#2c2420]"}`}>
              {t(TYPE_LABEL[x], lang)}
            </Link>
          ))}
        </nav>

        {type === "as" && <p className="mt-6 max-w-2xl rounded-2xl border border-[#d9ccb8] bg-white/60 p-4 text-sm text-[#6d5f55]">{t(TX.asNote, lang)}</p>}

        {vip.length > 0 && (
          <section id="vip" className="mt-10 rounded-[32px] bg-[#1d1712] px-5 pt-2 pb-8 text-[#f6ead2]">
            <Group title={`✦ ${t(TX.vip, lang)}`} lead={t(TX.vipLead, lang)} type={type} themes={vip} lang={lang} codeLabel={t(TX.code, lang)} dark />
          </section>
        )}
        <Group title={t(TX.best, lang)} type={type} themes={best} lang={lang} codeLabel={t(TX.code, lang)} />
        {other.length > 0 && <Group title={t(TX.other, lang)} type={type} themes={other} lang={lang} codeLabel={t(TX.code, lang)} />}
      </div>
    </main>
  );
}

function Group({ title, lead, type, themes, lang, codeLabel, dark = false }:
  { title: string; lead?: string; type: EventType; themes: Theme[]; lang: Lang; codeLabel: string; dark?: boolean }) {
  const sub = dark ? "text-[#cbb894]" : "text-[#6d5f55]";
  return (
    <section className="mt-10">
      <h2 className={`font-display text-2xl font-semibold ${lead ? "mb-2" : "mb-5"}`}>{title}</h2>
      {lead && <p className={`mb-6 max-w-2xl text-sm leading-relaxed ${sub}`}>{lead}</p>}
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(234px,1fr))] justify-items-center gap-x-5 gap-y-8">
        {themes.map((id) => {
          const th = THEMES[id];
          const href = `/templates/${type}/${id}${lang === "ru" ? "?lang=ru" : ""}`;
          return (
            <li key={id} className="w-[234px]" data-testid="template-card">
              <Link href={href} className="group block" target="_blank">
                <div className="relative h-[492px] w-[234px] overflow-hidden rounded-[28px] border-[6px] border-[#2c2420] bg-[#2c2420] shadow-lg transition group-hover:-translate-y-1 group-hover:shadow-2xl">
                  <iframe src={`/templates/${type}/${id}?frame=1${lang === "ru" ? "&lang=ru" : ""}`} title={t(th.name, lang)} loading="lazy" tabIndex={-1}
                    className="pointer-events-none absolute top-0 left-0 h-[844px] w-[390px] origin-top-left scale-[.569] border-0" />
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-display text-xl font-semibold">{t(th.name, lang)}</p>
                    <p className={`text-sm leading-snug ${sub}`}>{t(th.about, lang)}</p>
                  </div>
                  <span className="mt-1 flex shrink-0" aria-hidden>
                    {th.swatch.map((c) => <i key={c} className={`-ml-1.5 h-4 w-4 rounded-full border-2 ${dark ? "border-[#1d1712]" : "border-[#f6f1e8]"}`} style={{ background: c }} />)}
                  </span>
                </div>
                <p className={`mt-1 font-mono text-xs ${dark ? "text-[#a8977a]" : "text-[#9a8c7f]"}`}>{codeLabel}: {id}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
