import { useId, type ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

/** Springs its children in (lift + un-tilt + scale) the first time they scroll into view. */
export function Pop({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  return (
    <div ref={ref} className={`lf-pop ${inView ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Section heading: a tape-label kicker, a giant serif title and a scribbled side note. */
export function SectionTitle({ kicker, title, note }: { kicker: string; title: string; note?: string }) {
  return (
    <Pop className="mb-12 sm:mb-16">
      <span className="inline-block -rotate-2 rounded-md border-2 border-lofi-ink bg-lofi-mustard px-3 py-1 font-tape text-xs uppercase tracking-[0.2em] shadow-chunky">
        {kicker}
      </span>
      <div className="mt-5 flex flex-wrap items-end gap-x-5 gap-y-1">
        <h2 className="font-display text-5xl font-black leading-[0.9] tracking-tight sm:text-7xl">{title}</h2>
        {note && <span className="rotate-[-4deg] pb-2 font-hand text-2xl text-lofi-soft sm:text-3xl">{note}</span>}
      </div>
      <Squiggle className="mt-3 h-4 w-48 text-lofi-coral" />
    </Pop>
  );
}

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 16" fill="none" className={className} aria-hidden="true">
      <path d="M2 9c12-8 22 8 34 0s22-8 34 0 22 8 34 0 22-8 34 0 22 8 34 0 22-8 26-2" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/** Animated equaliser bars; they only move while `playing`. */
export function Eq({ playing, className = "" }: { playing: boolean; className?: string }) {
  return (
    <span className={`lf-eq ${playing ? "is-playing" : ""} ${className}`} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

/** Text running round a circle, slowly spinning: the classic sticker badge. */
export function SpinBadge({ text, center, className = "" }: { text: string; center: ReactNode; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <div className={`grid h-32 w-32 place-items-center rounded-full border-2 border-lofi-ink bg-lofi-paper shadow-chunky ${className || "relative"}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_16s_linear_infinite] motion-reduce:animate-none" aria-hidden="true">
        <defs>
          <path id={id} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-lofi-ink font-tape" style={{ fontSize: 9.2, letterSpacing: 1 }}>
          <textPath href={`#${id}`} textLength="230" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="text-3xl" aria-hidden="true">
        {center}
      </span>
      <span className="sr-only">{text}</span>
    </div>
  );
}

/** Two crossing strips of scrolling text, like tape stuck across the page. */
export function Marquee({ items, className = "", reverse = false }: { items: string[]; className?: string; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`lf-tape overflow-hidden border-y-2 border-lofi-ink ${className}`}>
      <div className={`lf-marquee py-3 ${reverse ? "lf-marquee-rev" : ""}`}>
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= items.length} className="mx-5 inline-flex items-center gap-10 whitespace-nowrap font-display text-2xl font-bold italic sm:text-3xl">
            {t}
            <span className="not-italic" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
