"use client";
// Per-theme decoration: everything that differs between designs lives here,
// so Invitation.tsx stays one layout for all themes.
import { createContext, useContext } from "react";
import type { Theme } from "@/lib/types";
import {
  Balloon, Balloons, Band, Blossom, Corner, Divider, Heart, HornPair, LineDivider, OrnamentField, Petals,
  QuietDivider, Rosette, Sprig, Star, StarField, Steppe, Sun, Yurt,
} from "./Ornaments";
import { isVip, sceneFor, THEMES } from "@/lib/themes";

export const ThemeCtx = createContext<Theme>("altyn");
const useTheme = () => useContext(ThemeCtx);

/** Fixed layer behind the page. VIP designs: the AI-painted scene (the order's own, or the built-in one). */
export function Backdrop({ scene }: { scene?: string }) {
  const th = useTheme();
  if (isVip(th))
    return (
      <>
        <div className="vip-scene" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sceneFor(th, scene)} alt="" />
        </div>
        <div className="vip-veil" aria-hidden />
        {!THEMES[th].still && <Sparks />}
      </>
    );
  if (th === "aspan") return <StarField />;
  if (th === "ornek") return <OrnamentField />;
  if (th === "gul") return <Petals />;
  if (th === "dala") return <Steppe />;
  if (th === "balapan") return <Balloons />;
  return null; // aq, altyn, tynysh: calm background
}

/** Gold sparks drifting up (fixed positions so server and client render the same). */
const SPARKS = [[6, 0, 5], [14, 3.5, 3], [23, 7, 4], [31, 1.5, 6], [40, 9, 3], [48, 4.5, 5], [57, 11, 4], [65, 2.5, 3], [72, 6.5, 6], [80, 10, 4], [88, 1, 5], [95, 8, 3]];
export function Sparks() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden>
      {SPARKS.map(([x, delay, size], i) => (
        <span key={i} className="spark" style={{ left: `${x}%`, width: size, height: size, animationDelay: `${delay}s`, animationDuration: `${12 + (i % 4) * 2}s` }} />
      ))}
    </div>
  );
}

const flank = (mark: React.ReactNode, className: string) => (
  <div className={`flex items-center justify-center gap-3 text-accent ${className}`} aria-hidden>
    <span className="h-px w-16 bg-gradient-to-r from-transparent to-current" />
    {mark}
    <span className="h-px w-16 bg-gradient-to-l from-transparent to-current" />
  </div>
);

export function ThemedDivider({ className = "" }: { className?: string }) {
  const th = useTheme();
  if (th === "aq") return <LineDivider className={className} />;
  if (th === "tynysh") return <QuietDivider className={className} />;
  if (th === "gul") return flank(<Blossom className="orn-sway h-7 w-7" />, className);
  if (th === "dala") return flank(<Sun className="sun-turn h-8 w-8" />, className);
  if (th === "balapan") return flank(<Heart className="beat h-6 w-6 text-accent2" />, className);
  if (th === "mangi") return <QuietDivider className={className} />;
  if (isVip(th)) return flank(<Mark className="h-6 w-6" />, className);
  return <Divider className={className} />;
}

/** Card wrapper for each section. */
export function Card({ children }: { children: React.ReactNode }) {
  const th = useTheme();
  if (th === "ornek")
    return (
      <div className="overflow-hidden rounded-xl border border-line bg-card shadow-md">
        <Band className="text-accent" />
        <div className="px-5 py-8">{children}</div>
        <Band className="rotate-180 text-accent" />
      </div>
    );
  if (isVip(th))
    return <div className="vip-card rounded-[28px] border border-line bg-card px-6 py-9 shadow-xl backdrop-blur-md">{children}</div>;
  const shape =
    th === "aq" ? "rounded-none border-line bg-card px-6 py-10"
    : th === "tynysh" ? "rounded-2xl border-line bg-card px-6 py-9"
    : th === "balapan" ? "rounded-[2rem] border-2 border-dashed border-line bg-card px-5 py-8 shadow-sm"
    : "rounded-3xl border-line bg-card px-5 py-8 shadow-sm backdrop-blur-sm";
  return <div className={`border ${shape}`}>{children}</div>;
}

/** Corner ornaments on the cover. */
export function CoverCorners() {
  const th = useTheme();
  if (th === "aq" || th === "tynysh" || th === "dala" || isVip(th)) return null;
  if (th === "gul")
    return (
      <>
        <Sprig className="pointer-events-none absolute top-12 left-1 h-24 w-24 -scale-x-100 rotate-[200deg] opacity-90" />
        <Sprig className="pointer-events-none absolute top-12 right-1 h-24 w-24 rotate-[160deg] opacity-90" />
      </>
    );
  if (th === "balapan")
    return (
      <>
        <Balloon className="float pointer-events-none absolute top-14 left-4 h-24 w-10 -rotate-12" />
        <Balloon className="float pointer-events-none absolute top-20 right-5 h-20 w-8 rotate-12" color="var(--accent2)" />
      </>
    );
  return (
    <>
      <Corner className="top-14 left-3 -rotate-45" />
      <Corner className="top-14 right-3 rotate-45" />
    </>
  );
}

/** Theme mark used where there is no photo, on the seal, music button and footer. */
function Mark({ className = "" }: { className?: string }) {
  const th = useTheme();
  if (th === "batyr") return <Sun className={className} />;
  if (th === "ayly") return <Star className={className} />;
  if (th === "mangi") return <HornPair className={className} />;
  if (th === "gul" || th === "gulzar") return <Blossom className={className} />;
  if (th === "dala") return <Sun className={className} />;
  if (th === "balapan") return <Heart className={className} />;
  if (th === "tynysh") return <HornPair className={className} />;
  return <Rosette className={className} />;
}

/** Cover photo with the frame that suits the theme. Without a photo the frame holds the theme's ornament. */
export function CoverPhoto({ src, alt }: { src?: string; alt: string }) {
  const th = useTheme();
  // VIP: the scene is the art; a photo, if given, sits in a gold oval frame
  if (isVip(th))
    return src ? (
      <div className="float relative mt-10 mb-7 w-[62%]">
        <span aria-hidden className="absolute -inset-2.5 rounded-[50%] border border-[var(--accent)] opacity-70" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="relative aspect-[3/4] w-full rounded-[50%] border-[5px] border-[var(--accent)] object-cover shadow-2xl" />
      </div>
    ) : (
      <div className="h-[30vh]" data-testid="no-photo" />
    );
  const pic = (cls: string) =>
    src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={`relative w-full object-cover ${cls}`} />
    ) : (
      <div role="img" aria-label={alt} data-testid="no-photo"
        className={`relative grid w-full place-items-center overflow-hidden ${cls}`}
        style={{ background: "radial-gradient(circle at 50% 38%, var(--card), var(--bg2) 75%)" }}>
        <Mark className="h-[46%] w-[46%] text-accent opacity-80" />
      </div>
    );

  if (th === "aq")
    return (
      <div className="relative mt-12 mb-10 w-[72%]">
        <span aria-hidden className="absolute -inset-3 border border-line" />
        {pic("aspect-[3/4] grayscale-[15%]")}
      </div>
    );
  if (th === "gul")
    return (
      <div className="float relative mt-12 mb-8 w-[70%]">
        {pic("aspect-[3/4] rounded-[50%] border-4 border-[var(--line)] shadow-xl")}
        <Sprig className="absolute -bottom-6 -left-8 h-28 w-28 -scale-x-100" />
        <Sprig className="absolute -right-8 -bottom-6 h-28 w-28" />
      </div>
    );
  if (th === "balapan")
    return (
      <div className="float relative mt-12 mb-8 w-[68%]">
        <span aria-hidden className="absolute -inset-3 rounded-full border-[3px] border-dashed border-accent2 opacity-60" />
        {pic("aspect-square rounded-full border-[6px] border-[var(--card)] shadow-xl")}
        <Heart className="beat absolute -right-1 bottom-2 h-10 w-10 text-accent" />
      </div>
    );
  if (th === "tynysh")
    return (
      <div className="relative mt-12 mb-8 w-[66%]">
        {pic("aspect-[3/4] rounded-t-full border border-[var(--line)] shadow-md")}
      </div>
    );
  if (th === "dala")
    return (
      <div className="float relative mt-12 mb-8 w-[72%]">
        {pic("aspect-[3/4] rounded-t-full border-4 border-[var(--card)] shadow-2xl")}
        <Yurt className="absolute -bottom-4 -left-6 h-14 w-20 text-[var(--accent2)]" />
      </div>
    );
  return (
    <div className="float relative mt-12 mb-8 w-[74%]">
      <Rosette className="spin-slow absolute -inset-[14%] text-accent opacity-30" />
      {pic(`aspect-[3/4] rounded-t-full border-4 border-[var(--line)] shadow-2xl ${th === "ornek" ? "outline outline-1 outline-offset-4 outline-[var(--accent)]" : ""}`)}
    </div>
  );
}

/** Letters for the Ақ seal: first letter of each name ("Әйгерім & Нұрлан" -> "Ә Н", "Алихан" -> "А").
 *  "және" / "и" only count as separators between spaces, so "Алихан" isn't split at its "и". */
const initials = (names: string) =>
  names.split(/\s*[&+]\s*|\s+(?:және|и)\s+/i).map((n) => n.trim()[0]).filter(Boolean).slice(0, 2).join(" ");

export function SealMark({ names }: { names: string }) {
  const th = useTheme();
  if (isVip(th) && th !== "mangi") return <span className="font-display text-3xl font-semibold tracking-widest text-[#4a2f0c]">{initials(names)}</span>;
  if (th === "aq") return <span className="font-display text-2xl font-semibold tracking-widest text-[var(--env2)]">{initials(names)}</span>;
  if (th === "gul") return <Blossom className="h-14 w-14 text-[var(--env2)]" />;
  const size = th === "balapan" ? "h-11 w-11" : th === "dala" || th === "tynysh" ? "h-14 w-14" : "h-16 w-16";
  return <Mark className={`${size} text-[var(--env2)]`} />;
}

export function MusicIcon({ playing }: { playing: boolean }) {
  const th = useTheme();
  if (th === "aq" || th === "tynysh" || th === "mangi")
    return (
      <svg viewBox="0 0 24 24" className={`h-6 w-6 ${playing ? "" : "opacity-50"}`} fill="currentColor" aria-hidden>
        <path d="M9 17.5a2.5 2.5 0 1 1-2-2.45V5l11-2v11.5a2.5 2.5 0 1 1-2-2.45V6.4L9 7.7v9.8Z" />
      </svg>
    );
  const motion = th === "balapan" ? "beat" : "spin-slow";
  return <Mark className={`${th === "balapan" ? "h-6 w-6" : "h-8 w-8"} ${playing ? motion : "opacity-50"}`} />;
}

export function FooterMark() {
  const th = useTheme();
  if (th === "aq") return <LineDivider />;
  if (th === "tynysh" || th === "mangi") return <QuietDivider />;
  if (isVip(th)) return <Mark className="spin-slow h-14 w-14 opacity-80" />;
  if (th === "gul") return <Sprig className="h-20 w-20" />;
  if (th === "dala") return <Yurt className="h-14 w-20 text-[var(--accent2)] opacity-80" />;
  if (th === "balapan") return <Balloon className="float h-24 w-10" />;
  return <Rosette className="spin-slow h-16 w-16 opacity-60" />;
}

/** Extra trim for the Ою-өрнек theme: ornament bands framing the envelope / under the cover date. */
export function Trim({ className = "" }: { className?: string }) {
  return useTheme() === "ornek" ? <Band className={`mx-auto max-w-[300px] ${className}`} /> : null;
}
