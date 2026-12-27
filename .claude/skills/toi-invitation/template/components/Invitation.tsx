"use client";
import { useEffect, useRef, useState } from "react";
import type { EventData, Lang, Wish } from "@/lib/types";
import { startsAt } from "@/lib/types";
import { googleCalendarUrl, icsDataUrl } from "@/lib/calendar";
import { longDate, monthTitle, parts, shortDate, t, TYPE_LABEL, ui, WEEKDAYS_SHORT } from "@/lib/i18n";
import { HornPair, Rosette } from "./Ornaments";
import { isVip, sceneFor } from "@/lib/themes";
import { Backdrop, Card, Trim, CoverCorners, CoverPhoto, FooterMark, MusicIcon, SealMark, ThemeCtx, ThemedDivider } from "./Decor";
import { RsvpForm, WishesBox } from "./Forms";

/** demo: catalogue preview with sample data (forms don't send anything). */
/** startOpen: skip the opening (catalogue cards show the cover). */
type Props = { event: EventData; wishes: Wish[]; initialLang: Lang; past: boolean; demo?: boolean; viewOnly?: boolean; startOpen?: boolean };

export default function Invitation({ event: e, wishes, initialLang, past, demo = false, viewOnly = false, startOpen = false }: Props) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [opening, setOpening] = useState(startOpen);
  const [opened, setOpened] = useState(startOpen);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const L = (k: Parameters<typeof ui>[0]) => ui(k, lang, e.type);

  // Lock scrolling until the envelope is opened
  useEffect(() => {
    document.documentElement.classList.toggle("locked", !opened);
    document.documentElement.lang = lang;
  }, [opened, lang]);

  // Reveal sections on scroll
  useEffect(() => {
    if (!opened) return;
    const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [opened]);

  function open() {
    if (opening) return;
    setOpening(true);
    audio.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    setTimeout(() => setOpened(true), 2000);
  }
  function toggleMusic() {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    else { a.pause(); setPlaying(false); }
  }

  const type = t(TYPE_LABEL[e.type], lang);
  const vip = isVip(e.theme);

  return (
    <ThemeCtx.Provider value={e.theme}>
    <div data-theme={e.theme} className="page-bg relative min-h-dvh overflow-x-hidden font-body text-ink">
      {e.music && <audio ref={audio} src={e.music} loop preload="auto" />}
      <Backdrop scene={e.scene} />

      {e.languages.includes("ru") && (
        <div className="fixed top-3 right-3 z-[60] flex overflow-hidden rounded-full border border-line bg-card text-xs font-semibold backdrop-blur" role="group" aria-label="Тіл / Язык">
          {(["kk", "ru"] as Lang[]).map((l) => (
            <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
              className={`px-3 py-1.5 ${lang === l ? "bg-accent text-[var(--btn-ink)]" : "text-muted"}`}>
              {l === "kk" ? "ҚАЗ" : "РУС"}
            </button>
          ))}
        </div>
      )}

      {/* 1. VIP: yurt doors that swing open onto the scene */}
      {!opened && vip && (
        <div className={`vip-gate fixed inset-0 z-50 overflow-hidden bg-[var(--env2)] ${opening ? "opening" : ""}`} data-testid="vip-gate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sceneFor(e.theme, e.scene)} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="door door-l content-start pt-[12vh]" aria-hidden><Rosette className="h-16 w-16 text-[var(--seal)] opacity-50" /></div>
          <div className="door door-r content-start pt-[12vh]" aria-hidden><Rosette className="h-16 w-16 text-[var(--seal)] opacity-50" /></div>
          <button onClick={open} aria-label={L("tap")}
            className="gate-face absolute inset-0 z-[3] flex flex-col items-center justify-center gap-6 px-6 text-center text-[var(--gate-ink)]">
            <p className="font-display text-sm tracking-[.4em] uppercase opacity-90">{type}</p>
            <div className="medallion grid h-28 w-28 place-items-center rounded-full border-2 border-[var(--gate-ink)] shadow-2xl ring-4 ring-black/10">
              <SealMark names={e.names} />
            </div>
            <p className="vip-foil font-display text-4xl leading-tight font-semibold">{e.names}</p>
            <p className="tap-hint text-sm tracking-wide">{L("tap")}</p>
          </button>
        </div>
      )}

      {/* 1. Envelope */}
      {!opened && !vip && (
        <div className={`env-overlay fixed inset-0 z-50 grid place-items-center px-6 ${opening ? "opening" : ""}`}
          style={{ background: "radial-gradient(circle at 50% 40%, var(--env), var(--env2))" }}>
          <button onClick={open} className="flex w-full max-w-[340px] flex-col items-center gap-6 text-[var(--seal)]" aria-label={L("tap")}>
            <Trim className="text-[var(--seal)]" />
            <p className="font-display text-sm tracking-[.35em] uppercase opacity-80">{type}</p>
            <div className="envelope relative aspect-[3/2] w-full">
              <div className="env-letter grid place-items-center"><HornPair className="h-14 w-14 text-accent" /></div>
              <div className="env-pocket rounded-md" />
              <div className="env-flap rounded-t-md" />
              <div className="env-seal absolute top-[46%] left-1/2 z-[4] grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-lg"
                style={{ background: "radial-gradient(circle at 35% 30%, #fff6, transparent 60%), var(--seal)" }}>
                <SealMark names={e.names} />
              </div>
            </div>
            <p className="font-display text-3xl font-semibold">{e.names}</p>
            <p className="tap-hint text-sm tracking-wide">{L("tap")}</p>
            <Trim className="rotate-180 text-[var(--seal)]" />
          </button>
        </div>
      )}

      {opened && e.music && (
        <button onClick={toggleMusic} aria-label={playing ? L("musicOff") : L("musicOn")}
          className="fixed right-4 bottom-4 z-40 grid h-12 w-12 place-items-center rounded-full border border-line bg-card text-accent shadow-lg backdrop-blur">
          <MusicIcon playing={playing} />
          {!playing && <span className="absolute h-0.5 w-8 rotate-45 bg-current" />}
        </button>
      )}

      <main className="relative z-10 mx-auto max-w-md">
        {/* 2. Cover */}
        <section className="relative flex min-h-dvh flex-col items-center justify-center px-6 pt-14 pb-10 text-center">
          <CoverCorners />
          {vip ? (
            <div className="vip-halo flex w-full flex-col items-center rounded-full px-4 py-10">
              <p className="font-display text-sm tracking-[.4em] text-accent2 uppercase">{L("invite")}</p>
              <CoverPhoto src={e.photo} alt={e.names} />
              <p className="font-display text-xl text-accent2 italic">{type}</p>
              <h1 className="vip-foil mt-1 font-display text-5xl leading-tight font-bold">{e.names}</h1>
              <p className="mt-3 text-sm font-semibold tracking-[.3em] text-accent2">{shortDate(e.date)}</p>
            </div>
          ) : (
            <>
              <p className="font-display text-sm tracking-[.4em] text-muted uppercase">{L("invite")}</p>
              <CoverPhoto src={e.photo} alt={e.names} />
              <p className="font-display text-xl text-accent italic">{type}</p>
              <h1 className="names mt-1 font-display text-5xl leading-tight font-bold">{e.names}</h1>
              <p className="mt-3 text-sm tracking-[.3em] text-muted">{shortDate(e.date)}</p>
            </>
          )}
          <Trim className="mt-8 w-full text-accent" />
        </section>

        {/* 3. Greeting */}
        <Section>
          <ThemedDivider className="mb-6" />
          <h2 className="font-display text-3xl font-semibold text-accent2">{L("dear")}</h2>
          <p className="mt-4 leading-relaxed whitespace-pre-line">{t(e.greeting, lang)}</p>
        </Section>

        <Picture src={e.gallery?.[0]} />

        {/* 4. Date */}
        <Section title={L("when")}>
          <p className="font-display text-2xl font-semibold">{longDate(e.date, lang)}</p>
          {e.gather_time ? (
            <div className="mx-auto mt-4 grid max-w-[280px] grid-cols-2 gap-2" data-testid="times">
              {([["gather", e.gather_time], ["start", e.time]] as const).map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-line px-2 py-3">
                  <div className="font-body text-2xl font-semibold text-accent tabular-nums">{v}</div>
                  <div className="text-xs text-muted">{L(k)}</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-1 text-muted">{L("timeAt")} <b className="text-ink">{e.time}</b></p>
          )}
          <Calendar date={e.date} lang={lang} />
          {!past && <AddToCalendar e={e} title={`${e.names} · ${type}`} lang={lang} />}
        </Section>

        {/* 5. Venue */}
        <Section title={L("where")}>
          <p className="font-display text-2xl font-semibold">{e.venue.name}</p>
          <p className="mt-1 text-muted">{e.venue.address}</p>
          <a href={e.venue.gis_url} target="_blank" rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-[var(--btn-ink)] shadow-md active:scale-95">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
            {L("map")}
          </a>
        </Section>

        <Picture src={e.gallery?.[1]} />

        {/* 5a. Program (optional) */}
        {!!e.program?.length && (
          <Section title={L("program")}>
            <ol className="mx-auto max-w-[320px] text-left" data-testid="program">
              {e.program.map((p, i) => (
                <li key={i} className="relative flex gap-4 pb-5 last:pb-0">
                  {i < e.program!.length - 1 && <span aria-hidden className="absolute top-5 bottom-0 left-[4.61rem] w-px bg-[var(--line)]" />}
                  <span className="w-[3.3rem] shrink-0 text-right font-body text-base font-semibold text-accent tabular-nums">{p.time}</span>
                  <span aria-hidden className="relative z-[1] mt-[0.45rem] h-2.5 w-2.5 shrink-0 rotate-45 border border-accent bg-[var(--card)]" />
                  <span className="leading-snug">{t(p.text, lang)}</span>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {/* 5b. Dress code (optional) */}
        {e.dress_code && (
          <Section title={L("dress")}>
            <p className="leading-relaxed whitespace-pre-line">{t(e.dress_code.text, lang)}</p>
            {!!e.dress_code.colors?.length && (
              <div className="mt-5 flex flex-wrap justify-center gap-3" data-testid="dress-colors">
                {e.dress_code.colors.map((c) => (
                  <span key={c} className="h-11 w-11 rounded-full border-2 border-[var(--line)] shadow-inner" style={{ background: c }} title={c} />
                ))}
              </div>
            )}
          </Section>
        )}

        {/* 6. Wishes (hidden for view-only events: nothing can be saved) */}
        {!viewOnly && (
        <Section title={L("wishes")}>
          <p className="mb-4 text-muted">{L("wishLead")}</p>
          <WishesBox slug={e.slug} lang={lang} initial={wishes} type={e.type} demo={demo} />
        </Section>
        )}

        {/* 7. Hosts + countdown */}
        <Section title={L("hosts")}>
          <p className="font-display text-3xl font-semibold whitespace-pre-line">{t(e.hosts, lang)}</p>
          <Countdown e={e} lang={lang} />
        </Section>

        {/* 8. RSVP (hidden once the event has started) */}
        {!past && !viewOnly && (
          <Section title={L("rsvp")}>
            <p className="mb-4 text-muted">{L("rsvpLead")}</p>
            <RsvpForm slug={e.slug} lang={lang} type={e.type} demo={demo} />
          </Section>
        )}

        <footer className="flex justify-center pt-4 pb-24 text-accent"><FooterMark /></footer>
      </main>
    </div>
    </ThemeCtx.Provider>
  );
}

/** Extra picture between sections (optional, decorative). */
function Picture({ src }: { src?: string }) {
  if (!src) return null;
  return (
    <div className="reveal px-5 py-8" data-testid="picture">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="w-full rounded-3xl border-4 border-[var(--accent)] shadow-2xl" />
    </div>
  );
}

function Section({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="reveal px-5 py-8 text-center">
      <Card>
        {title && <><h2 className="font-display text-3xl font-semibold text-accent2">{title}</h2><ThemedDivider className="mt-2 mb-5" /></>}
        {children}
      </Card>
    </section>
  );
}

function AddToCalendar({ e, title, lang }: { e: EventData; title: string; lang: Lang }) {
  const link = "inline-flex items-center justify-center gap-2 rounded-full border border-accent px-4 py-2.5 text-sm font-semibold text-accent active:scale-95";
  return (
    <div className="mt-6" data-testid="add-calendar">
      <p className="mb-3 text-sm tracking-widest text-muted uppercase">{ui("addCal", lang)}</p>
      <div className="grid grid-cols-2 gap-2">
        <a className={link} href={googleCalendarUrl(e, title)} target="_blank" rel="noopener noreferrer">{ui("calGoogle", lang)}</a>
        <a className={link} href={icsDataUrl(e, title)} download={`${e.slug}.ics`}>{ui("calApple", lang)}</a>
      </div>
    </div>
  );
}

function Calendar({ date, lang }: { date: string; lang: Lang }) {
  const { y, m, d } = parts(date);
  const first = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells = [...Array(first).fill(0), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (
    <div className="mx-auto mt-6 max-w-[300px]" data-testid="calendar">
      <p className="mb-3 font-display text-xl font-semibold text-accent">{monthTitle(date, lang)}</p>
      <div className="grid grid-cols-7 gap-y-2 text-sm">
        {WEEKDAYS_SHORT[lang].map((w) => <span key={w} className="text-xs font-semibold text-muted">{w}</span>)}
        {cells.map((n, i) => (
          <span key={i} className="grid place-items-center">
            {n === d ? (
              <span className="day-ring grid h-9 w-9 place-items-center rounded-full bg-accent2 font-bold text-white" aria-current="date">{n}</span>
            ) : (
              <span className="grid h-9 w-9 place-items-center">{n || ""}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

function Countdown({ e, lang }: { e: EventData; lang: Lang }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const target = startsAt(e).getTime();
  if (now !== null && now >= target)
    return <p className="mt-6 font-display text-xl leading-snug text-accent2 italic" data-testid="thanks">{t(e.thank_you, lang) || ui("thanks", lang, e.type)}</p>;
  const left = Math.max(0, target - (now ?? target));
  const units: [number, Parameters<typeof ui>[0]][] = [
    [Math.floor(left / 864e5), "d"], [Math.floor(left / 36e5) % 24, "h"], [Math.floor(left / 6e4) % 60, "m"], [Math.floor(left / 1e3) % 60, "s"]];
  return (
    <div className="mt-6" data-testid="countdown">
      <p className="mb-3 text-sm tracking-widest text-muted uppercase">{ui("until", lang, e.type)}</p>
      <div className="grid grid-cols-4 gap-2">
        {units.map(([v, k]) => (
          <div key={k} className="rounded-2xl border border-line py-3">
            <div className="font-display text-3xl font-bold text-accent tabular-nums">{now === null ? "–" : String(v).padStart(2, "0")}</div>
            <div className="text-xs text-muted">{ui(k, lang)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
