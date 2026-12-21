import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Invitation from "@/components/Invitation";
import { getEvent, listWishes } from "@/lib/store";
import { longDate, t, TYPE_LABEL } from "@/lib/i18n";
import { startsAt, type Lang } from "@/lib/types";
import { isVip } from "@/lib/themes";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug }, { lang: l }] = await Promise.all([params, searchParams]);
  const ev = await getEvent(slug);
  if (!ev) return { title: "Шақыру" };
  const e = ev.data;
  const lang: Lang = l === "ru" && e.languages.includes("ru") ? "ru" : "kk";
  const title = `${e.names} · ${t(TYPE_LABEL[e.type], lang)}`;
  const description = `${longDate(e.date, lang)}, ${e.time} · ${e.venue.name}`;
  // Link preview picture: the photo; for VIP without a photo, the scene (small built-in version if not custom)
  const pic = e.photo || (isVip(e.theme) ? e.scene || `/vip/${e.theme}-thumb.jpg` : undefined);
  return {
    title,
    description,
    openGraph: { title, description, type: "website", locale: lang === "ru" ? "ru_RU" : "kk_KZ", ...(pic && { images: [{ url: pic, alt: e.names }] }) },
    twitter: { card: pic ? "summary_large_image" : "summary", title, description, ...(pic && { images: [pic] }) },
  };
}

export default async function Page({ params, searchParams }: Props) {
  await connection(); // always render fresh (new wishes, countdown state)
  const [{ slug }, { lang: l }] = await Promise.all([params, searchParams]);
  const ev = await getEvent(slug);
  if (!ev) notFound();
  const wishes = await listWishes(ev.id, 50);
  const lang: Lang = l === "ru" && ev.data.languages.includes("ru") ? "ru" : "kk";
  // host_token is never sent to the browser
  return <Invitation event={ev.data} wishes={wishes} initialLang={lang} past={startsAt(ev.data) <= new Date()} />;
}
