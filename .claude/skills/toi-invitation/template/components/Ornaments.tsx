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
