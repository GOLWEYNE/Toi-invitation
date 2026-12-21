import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Invitation from "@/components/Invitation";
import { DEMO_TYPES, demoEvent, demoWishes } from "@/lib/demo";
import { t, TYPE_LABEL } from "@/lib/i18n";
import { isVip, THEME_IDS, THEMES } from "@/lib/themes";
import type { EventType, Lang, Theme } from "@/lib/types";

// Catalogue preview: one design for one kind of event, with made-up sample content.
type Props = { params: Promise<{ type: string; theme: string }>; searchParams: Promise<{ lang?: string; frame?: string }> };

const parse = (type: string, theme: string) =>
  DEMO_TYPES.includes(type as EventType) && THEME_IDS.includes(theme as Theme) ? { type: type as EventType, theme: theme as Theme } : null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type, theme } = await params;
  const p = parse(type, theme);
  return { title: p ? `${t(THEMES[p.theme].name, "kk")} · ${t(TYPE_LABEL[p.type], "kk")} · Үлгі` : "Үлгі" };
}

export default async function DemoPage({ params, searchParams }: Props) {
  const [{ type, theme }, { lang: l, frame }] = await Promise.all([params, searchParams]);
  const p = parse(type, theme);
  if (!p) notFound();
  const lang: Lang = l === "ru" ? "ru" : "kk";
  return (
    <>
      {frame !== "1" && (
        <Link href={`/templates?type=${p.type}${lang === "ru" ? "&lang=ru" : ""}`}
          className="fixed top-3 left-3 z-[70] rounded-full bg-black/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          ← {lang === "ru" ? "Все дизайны" : "Барлық үлгілер"}
        </Link>
      )}
      <Invitation event={demoEvent(p.type, p.theme)} wishes={demoWishes(p.type)} initialLang={lang} past={false} demo startOpen={frame === "1" && isVip(p.theme)} />
    </>
  );
}
