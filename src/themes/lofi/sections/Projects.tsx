import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { projects } from "@/data/profile";
import { Pop, SectionTitle } from "../components/bits";

const NOTES = [
  { bg: "#ffb48f", rot: "-3deg" },
  { bg: "#b9a3ee", rot: "2deg" },
  { bg: "#6fcab6", rot: "-1.5deg" },
];

// Projects as sticky notes taped to the wall. They tilt toward the cursor in 3D and straighten up on hover.
export default function Projects() {
  return (
    <section id="projects" className="lf-section">
      <div className="lf-wrap">
        <SectionTitle kicker="pinned up" title="things i've built" note="(and shipped!)" />
        <div className="grid gap-10 pt-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Pop key={p.slug} delay={i * 130} className="h-full">
              <TiltNote bg={NOTES[i % 3].bg} rot={NOTES[i % 3].rot}>
                <span className="lf-note-tape" aria-hidden="true" />
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border-2 border-lofi-ink bg-lofi-paper px-2.5 py-0.5 font-tape text-[11px] uppercase tracking-widest">{p.kind}</span>
                  <span className="font-tape text-xs">{p.date}</span>
                </div>
                <h3 className="mt-5 font-display text-5xl font-black tracking-tight">{p.name}</h3>
                <p className="-rotate-1 font-hand text-2xl">{p.subtitle}</p>
                <ul className="mt-5 space-y-2 text-[15px] leading-relaxed">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span aria-hidden="true">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.tech.map((t) => (
                    <li key={t} className="lf-chip">
                      {t}
                    </li>
                  ))}
                </ul>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="lf-btn mt-6 py-2 text-sm">
                    <ExternalLink size={14} /> take a look
                  </a>
                )}
              </TiltNote>
            </Pop>
          ))}
        </div>
      </div>
    </section>
  );
}

function TiltNote({ bg, rot, children }: { bg: string; rot: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ry", `${(px * 14).toFixed(2)}deg`);
    ref.current.style.setProperty("--rx", `${(-py * 14).toFixed(2)}deg`);
  };
  const reset = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <article ref={ref} className="lf-note" style={{ "--bg": bg, "--rot": rot } as CSSProperties} onPointerMove={onMove} onPointerLeave={reset} data-cursor="ooh">
      {children}
    </article>
  );
}
