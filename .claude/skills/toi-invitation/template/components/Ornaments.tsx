import { useId } from "react";
// Original ornaments drawn for this template: a ram-horn (қошқар мүйіз) inspired pair of spirals,
// a four-fold rosette built from it, and a star for the night theme. Colours come from CSS vars.
type P = { className?: string; style?: React.CSSProperties };

const HORN = "M50 80 C50 54 61 36 79 35 C92 34 99 45 96 55 C93 64 83 66 78 60 C74 55 77 49 83 50";
const CURL = "M50 80 C47 72 40 69 34 72 C29 75 30 81 35 82";

/** Pair of mirrored horn spirals on a stem, base at the bottom centre (100×100). */
export function HornPair({ className, style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
      <path d={HORN} /><path d={CURL} />
      <g transform="translate(100 0) scale(-1 1)"><path d={HORN} /><path d={CURL} /></g>
      <path d="M50 70 L56 82 L50 94 L44 82 Z" fill="currentColor" stroke="none" />
      <circle cx="50" cy="20" r="4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Four horn pairs turned around a centre, inside a beaded ring. */
export function Rosette({ className, style }: P) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden fill="none" stroke="currentColor" strokeLinecap="round">
      <circle cx="100" cy="100" r="94" strokeWidth="2" strokeDasharray="1 9" />
      <circle cx="100" cy="100" r="84" strokeWidth="1.2" opacity=".6" />
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a} 100 100) translate(64 18) scale(.72)`} strokeWidth="4">
          <path d={HORN} /><path d={CURL} />
          <g transform="translate(100 0) scale(-1 1)"><path d={HORN} /><path d={CURL} /></g>
        </g>
      ))}
      {[45, 135, 225, 315].map((a) => (
        <path key={a} transform={`rotate(${a} 100 100)`} d="M100 34 L106 46 L100 58 L94 46 Z" fill="currentColor" stroke="none" opacity=".75" />
      ))}
      <circle cx="100" cy="100" r="10" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Horizontal divider: line, horn pair, line. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-accent ${className}`} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-current" />
      <HornPair className="h-9 w-9 orn-sway" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-current" />
    </div>
  );
}

/** Corner piece: horn pair turned 45° into the corner. */
export function Corner({ className = "" }: { className?: string }) {
  return <HornPair className={`pointer-events-none absolute h-16 w-16 text-accent opacity-80 ${className}`} />;
}

export function Star({ className, style }: P) {
  return (
    <svg viewBox="0 0 20 20" className={className} style={style} aria-hidden fill="currentColor">
      <path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0 Z" />
    </svg>
  );
}

// Fixed positions (no randomness, so server and client render the same).
const STARS = [[6, 8, 10, 0], [88, 5, 7, 1.2], [72, 18, 5, 2.1], [14, 30, 6, 0.6], [92, 38, 9, 1.7], [4, 55, 5, 2.6],
  [80, 62, 6, 0.3], [22, 74, 8, 1.4], [94, 84, 5, 2.2], [48, 92, 6, 0.9], [36, 12, 4, 1.9], [60, 46, 4, 2.8]];

/** Night-sky layer for the Aspan theme. */
export function StarField() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 text-accent" aria-hidden>
      {STARS.map(([x, y, s, d], i) => (
        <Star key={i} className="star absolute" style={{ left: `${x}%`, top: `${y}%`, width: s * 2, height: s * 2, animationDelay: `${d}s` }} />
      ))}
    </div>
  );
}

// ---------- Ою-өрнек theme ----------

/** Horizontal ornament band: horn pairs repeated along a line, framed by two rules (repeats to any width). */
export function Band({ className = "" }: { className?: string }) {
  const id = `orn-band-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  return (
    <svg className={`block h-6 w-full ${className}`} aria-hidden preserveAspectRatio="none">
      <defs>
        <pattern id={id} width="36" height="24" patternUnits="userSpaceOnUse">
          <g transform="translate(6 1) scale(.24)" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
            <path d={HORN} /><path d={CURL} />
            <g transform="translate(100 0) scale(-1 1)"><path d={HORN} /><path d={CURL} /></g>
          </g>
          <path d="M0 12 L3 9 L6 12 L3 15 Z" fill="currentColor" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="100%" height="1" fill="currentColor" opacity=".7" />
      <rect x="0" y="0" width="100%" height="24" fill={`url(#${id})`} />
      <rect x="0" y="23" width="100%" height="1" fill="currentColor" opacity=".7" />
    </svg>
  );
}

/** Faint felt-like (текемет) background: a lattice of small rosettes and diamonds. */
export function OrnamentField() {
  return (
    <svg className="pointer-events-none fixed inset-0 z-0 h-full w-full text-accent opacity-[.07]" aria-hidden>
      <defs>
        <pattern id="orn-field" width="88" height="88" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <g transform="translate(22 8) scale(.44)"><path d={HORN} /><path d={CURL} /><g transform="translate(100 0) scale(-1 1)"><path d={HORN} /><path d={CURL} /></g></g>
            <g transform="translate(66 80) rotate(180) scale(.44)"><path d={HORN} /><path d={CURL} /><g transform="translate(100 0) scale(-1 1)"><path d={HORN} /><path d={CURL} /></g></g>
          </g>
          <path d="M0 44 L6 38 L12 44 L6 50 Z M76 44 L82 38 L88 44 L82 50 Z" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#orn-field)" />
    </svg>
  );
}

// ---------- Гүл theme ----------

/** A small flower spray: one five-petal flower, a bud and three leaves on a curved stem (100×100). */
export function Sprig({ className, style }: P) {
  const petal = "M0 0 C-9 -10 -7 -24 0 -27 C7 -24 9 -10 0 0 Z";
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path d="M50 96 C48 76 42 60 34 44" fill="none" stroke="var(--accent2)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M45 70 C56 64 68 66 74 58 C64 54 52 58 45 70 Z" fill="var(--accent2)" opacity=".85" />
      <path d="M40 58 C30 56 22 50 20 40 C30 42 37 48 40 58 Z" fill="var(--accent2)" opacity=".7" />
      <path d="M48 84 C58 82 64 76 66 70 C58 70 51 75 48 84 Z" fill="var(--accent2)" opacity=".6" />
      <g transform="translate(34 36)">
        {[0, 72, 144, 216, 288].map((a) => <path key={a} d={petal} transform={`rotate(${a})`} fill="var(--accent)" opacity=".9" />)}
        <circle r="5" fill="var(--seal)" />
      </g>
      <path d="M60 46 C56 38 60 30 66 28 C70 34 68 42 60 46 Z" fill="var(--accent)" opacity=".7" />
    </svg>
  );
}

/** Small open flower for dividers, seals and the music button (100×100). */
export function Blossom({ className, style }: P) {
  const petal = "M0 0 C-14 -14 -11 -36 0 -42 C11 -36 14 -14 0 0 Z";
  return (
    <svg viewBox="-50 -50 100 100" className={className} style={style} aria-hidden fill="currentColor">
      {[0, 72, 144, 216, 288].map((a) => <path key={a} d={petal} transform={`rotate(${a})`} opacity=".85" />)}
      <circle r="8" fill="var(--seal)" />
    </svg>
  );
}

// Fixed values (no randomness): left %, size px, duration s, delay s, drift px.
const PETALS = [[8, 12, 14, 0, 40], [22, 9, 17, 4, -30], [37, 14, 15, 9, 50], [51, 10, 19, 2, -40], [64, 13, 16, 7, 30],
  [78, 9, 18, 12, -50], [90, 12, 15, 5, 35], [15, 8, 20, 14, 25], [44, 11, 17, 16, -25], [70, 10, 21, 10, 45]];

/** Petals drifting down the page for the Гүл theme. */
export function Petals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {PETALS.map(([x, s, dur, delay, drift], i) => (
        <svg key={i} viewBox="0 0 10 14" className="petal absolute -top-6"
          style={{ left: `${x}%`, width: s, height: s * 1.4, animationDuration: `${dur}s`, animationDelay: `${delay}s`, ["--drift" as string]: `${drift}px` }}>
          <path d="M5 0 C9 3 10 9 5 14 C0 9 1 3 5 0 Z" fill={i % 3 === 0 ? "var(--accent2)" : "var(--accent)"} opacity=".55" />
        </svg>
      ))}
    </div>
  );
}

// ---------- Ақ theme ----------

/** Plain rule with a small diamond in the middle. */
export function LineDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-accent ${className}`} aria-hidden>
      <span className="h-px w-20 bg-current opacity-40" />
      <span className="h-1.5 w-1.5 rotate-45 bg-current" />
      <span className="h-px w-20 bg-current opacity-40" />
    </div>
  );
}

// ---------- Дала theme ----------

/** Low sun with rays (100×100), for the Дала seal, divider and music button. */
export function Sun({ className, style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden fill="currentColor">
      <circle cx="50" cy="50" r="19" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M50 6 L54 22 L46 22 Z" transform={`rotate(${i * 30} 50 50)`} opacity={i % 2 ? 0.55 : 0.9} />
      ))}
    </svg>
  );
}

/** One киіз үй (yurt) silhouette: dome, walls, door and шаңырақ crown (100×70). */
export function Yurt({ className, style }: P) {
  return (
    <svg viewBox="0 0 100 70" className={className} style={style} aria-hidden>
      <path d="M8 40 C20 14 80 14 92 40 Z" fill="currentColor" />
      <rect x="10" y="40" width="80" height="28" rx="2" fill="currentColor" opacity=".88" />
      <path d="M10 46 H90 M10 56 H90" stroke="var(--seal)" strokeWidth="1.6" opacity=".7" />
      <path d="M42 68 V50 C42 46 58 46 58 50 V68 Z" fill="var(--accent)" />
      <ellipse cx="50" cy="19" rx="9" ry="3" fill="var(--seal)" opacity=".9" />
    </svg>
  );
}

/** Steppe at the bottom of the screen: far mountains with snow, near hills, two yurts; sun in the sky. */
export function Steppe() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <Sun className="sun-turn absolute top-[7%] right-[8%] h-20 w-20 text-accent opacity-70" />
      <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[26vh] w-full">
        <path d="M0 110 L50 62 L82 88 L130 40 L170 80 L210 52 L258 96 L300 50 L350 86 L400 60 V160 H0 Z" fill="var(--accent2)" opacity=".28" />
        <path d="M130 40 L146 56 L136 54 L128 60 L118 52 Z M300 50 L314 64 L304 62 L296 67 L288 60 Z M210 52 L222 64 L214 62 L206 66 Z" fill="#ffffff" opacity=".85" />
        <path d="M0 128 C60 104 120 118 190 110 C260 102 330 120 400 106 V160 H0 Z" fill="var(--accent2)" opacity=".42" />
        <path d="M0 146 C80 132 160 142 240 136 C300 132 350 140 400 134 V160 H0 Z" fill="var(--accent)" opacity=".35" />
      </svg>
      <Yurt className="absolute bottom-[5.5vh] left-[12%] h-12 w-16 text-[var(--accent2)] opacity-60" />
      <Yurt className="absolute bottom-[6.5vh] left-[30%] h-8 w-11 text-[var(--accent2)] opacity-45" />
    </div>
  );
}

// ---------- Балапан theme ----------

/** Rounded heart (100×100). */
export function Heart({ className, style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden fill="currentColor">
      <path d="M50 86 C20 64 8 48 8 32 C8 18 19 9 31 9 C40 9 46 14 50 21 C54 14 60 9 69 9 C81 9 92 18 92 32 C92 48 80 64 50 86 Z" />
    </svg>
  );
}

/** Balloon on a curly string (40×100). */
export function Balloon({ className, style, color = "var(--accent)" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 40 100" className={className} style={style} aria-hidden>
      <ellipse cx="20" cy="22" rx="17" ry="21" fill={color} />
      <ellipse cx="13" cy="14" rx="4" ry="7" fill="#fff" opacity=".35" />
      <path d="M17 43 L23 43 L20 48 Z" fill={color} />
      <path d="M20 48 C14 58 26 64 20 74 C14 84 24 90 20 99" fill="none" stroke={color} strokeWidth="1.4" opacity=".7" />
    </svg>
  );
}

// Fixed values: left %, size px, duration s, delay s, colour (0 accent, 1 accent2, 2 seal-ish).
const BALLOONS = [[6, 34, 22, 0, 0], [20, 26, 26, 6, 1], [34, 30, 24, 13, 0], [58, 24, 28, 3, 1], [72, 32, 23, 9, 0], [88, 26, 27, 16, 1], [46, 22, 30, 19, 0]];
const DOTS = [[10, 18, 1], [84, 12, 0], [64, 30, 1], [18, 52, 0], [90, 58, 1], [8, 78, 1], [76, 86, 0], [40, 8, 0], [52, 70, 1]];

/** Balloons slowly rising and soft dots: playful, for children's events. */
export function Balloons() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {DOTS.map(([x, y, c], i) => (
        <span key={`d${i}`} className="absolute h-3 w-3 rounded-full opacity-30" style={{ left: `${x}%`, top: `${y}%`, background: c ? "var(--accent2)" : "var(--accent)" }} />
      ))}
      {BALLOONS.map(([x, s, dur, delay, c], i) => (
        <Balloon key={i} className="balloon absolute -bottom-40 opacity-45" color={c ? "var(--accent2)" : "var(--accent)"}
          style={{ left: `${x}%`, width: s, height: s * 2.5, animationDuration: `${dur}s`, animationDelay: `${delay}s` }} />
      ))}
    </div>
  );
}

// ---------- Тыныш theme ----------

/** Quiet divider: thin lines and a small open diamond, no motion. */
export function QuietDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-accent ${className}`} aria-hidden>
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-current opacity-60" />
      <span className="h-2 w-2 rotate-45 border border-current" />
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-current opacity-60" />
    </div>
  );
}
