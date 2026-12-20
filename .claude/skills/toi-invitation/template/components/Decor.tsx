"use client";
// Per-theme decoration: everything that differs between designs lives here,
// so Invitation.tsx stays one layout for all themes.
import { createContext, useContext } from "react";
import type { Theme } from "@/lib/types";
import { Band, Blossom, Corner, Divider, LineDivider, OrnamentField, Petals, Rosette, Sprig, StarField } from "./Ornaments";

export const ThemeCtx = createContext<Theme>("altyn");
const useTheme = () => useContext(ThemeCtx);

/** Fixed layer behind the page. */
export function Backdrop() {
  const th = useTheme();
  if (th === "aspan") return <StarField />;
  if (th === "ornek") return <OrnamentField />;
  if (th === "gul") return <Petals />;
  return null;
}

export function ThemedDivider({ className = "" }: { className?: string }) {
  const th = useTheme();
  if (th === "aq") return <LineDivider className={className} />;
  if (th === "gul")
    return (
      <div className={`flex items-center justify-center gap-3 text-accent ${className}`} aria-hidden>
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-current" />
        <Blossom className="orn-sway h-7 w-7" />
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-current" />
      </div>
    );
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
  const shape = th === "aq" ? "rounded-none border-line bg-card px-6 py-10" : "rounded-3xl border-line bg-card px-5 py-8 shadow-sm backdrop-blur-sm";
  return <div className={`border ${shape}`}>{children}</div>;
}

/** Corner ornaments on the cover. */
export function CoverCorners() {
  const th = useTheme();
  if (th === "aq") return null;
  if (th === "gul")
    return (
      <>
        <Sprig className="pointer-events-none absolute top-12 left-1 h-24 w-24 -scale-x-100 rotate-[200deg] opacity-90" />
        <Sprig className="pointer-events-none absolute top-12 right-1 h-24 w-24 rotate-[160deg] opacity-90" />
      </>
    );
  return (
    <>
      <Corner className="top-14 left-3 -rotate-45" />
      <Corner className="top-14 right-3 rotate-45" />
    </>
  );
}

/** Cover photo with the frame that suits the theme. */
export function CoverPhoto({ src, alt }: { src: string; alt: string }) {
  const th = useTheme();
  /* eslint-disable @next/next/no-img-element */
  if (th === "aq")
    return (
      <div className="relative mt-12 mb-10 w-[72%]">
        <span aria-hidden className="absolute -inset-3 border border-line" />
        <img src={src} alt={alt} className="relative aspect-[3/4] w-full object-cover grayscale-[15%]" />
      </div>
    );
  if (th === "gul")
    return (
      <div className="float relative mt-12 mb-8 w-[70%]">
        <img src={src} alt={alt} className="relative aspect-[3/4] w-full rounded-[50%] border-4 border-[var(--line)] object-cover shadow-xl" />
        <Sprig className="absolute -bottom-6 -left-8 h-28 w-28 -scale-x-100" />
        <Sprig className="absolute -right-8 -bottom-6 h-28 w-28" />
      </div>
    );
  return (
    <div className="float relative mt-12 mb-8 w-[74%]">
      <Rosette className="spin-slow absolute -inset-[14%] text-accent opacity-30" />
      <img src={src} alt={alt} className={`relative aspect-[3/4] w-full rounded-t-full border-4 border-[var(--line)] object-cover shadow-2xl ${th === "ornek" ? "outline outline-1 outline-offset-4 outline-[var(--accent)]" : ""}`} />
    </div>
  );
  /* eslint-enable @next/next/no-img-element */
}

/** Letters for the Ақ seal: first letter of each name ("Әйгерім & Нұрлан" -> "Ә Н"). */
const initials = (names: string) =>
  names.split(/\s*(?:&|\+|және|и)\s*/i).map((n) => n.trim()[0]).filter(Boolean).slice(0, 2).join(" ");

export function SealMark({ names }: { names: string }) {
  const th = useTheme();
  if (th === "aq") return <span className="font-display text-2xl font-semibold tracking-widest text-[var(--env2)]">{initials(names)}</span>;
  if (th === "gul") return <Blossom className="h-14 w-14 text-[var(--env2)]" />;
  return <Rosette className="h-16 w-16 text-[var(--env2)]" />;
}

export function MusicIcon({ playing }: { playing: boolean }) {
  const th = useTheme();
  const cls = `h-8 w-8 ${playing ? "spin-slow" : "opacity-50"}`;
  if (th === "aq")
    return (
      <svg viewBox="0 0 24 24" className={`h-6 w-6 ${playing ? "" : "opacity-50"}`} fill="currentColor" aria-hidden>
        <path d="M9 17.5a2.5 2.5 0 1 1-2-2.45V5l11-2v11.5a2.5 2.5 0 1 1-2-2.45V6.4L9 7.7v9.8Z" />
      </svg>
    );
  if (th === "gul") return <Blossom className={cls} />;
  return <Rosette className={cls} />;
}

export function FooterMark() {
  const th = useTheme();
  if (th === "aq") return <LineDivider />;
  if (th === "gul") return <Sprig className="h-20 w-20" />;
  return <Rosette className="spin-slow h-16 w-16 opacity-60" />;
}

/** Extra trim for the Ою-өрнек theme: ornament bands framing the envelope / under the cover date. */
export function Trim({ className = "" }: { className?: string }) {
  return useTheme() === "ornek" ? <Band className={`mx-auto max-w-[300px] ${className}`} /> : null;
}
