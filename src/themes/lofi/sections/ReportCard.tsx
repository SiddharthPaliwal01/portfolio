import { certifications, education } from "@/data/profile";
import { useInView } from "@/hooks/useInView";
import { Pop, SectionTitle } from "../components/bits";

const STAR_COLORS = ["#f7c548", "#ffb48f", "#b9a3ee", "#6fcab6"];

// Education on ruled notebook paper, with the CGPA circled in red pen as it scrolls in.
export default function ReportCard() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  return (
    <section id="report-card" className="lf-section">
      <div className="lf-wrap">
        <SectionTitle kicker="school stuff" title="report card" note="m.tech, done ✓" />

        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
          <Pop>
            <div ref={ref} className={`lf-paper relative -rotate-1 rounded-sm px-6 pb-10 pl-[76px] pt-8 ${inView ? "is-in" : ""}`}>
              <p className="font-tape text-xs uppercase tracking-widest text-lofi-soft">{education.period}</p>
              <h3 className="mt-2 font-display text-3xl font-black leading-tight sm:text-4xl">{education.school}</h3>
              <p className="font-hand text-2xl">{education.place}</p>
              <p className="mt-4 text-lg font-medium">{education.degree}</p>

              <div className="mt-6 flex items-center gap-4">
                <span className="font-hand text-2xl">cgpa:</span>
                <span className="relative px-4 py-1 font-hand text-5xl font-bold text-lofi-coral">
                  {education.cgpa}
                  <svg viewBox="0 0 140 70" className="lf-circle-draw pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)]" fill="none" aria-hidden="true">
                    <path d="M18 40c-6-16 22-30 56-30s58 10 56 26-30 26-62 26S14 52 22 30c6-14 30-22 46-22" stroke="#ff7a5c" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </div>

              <p className="mt-8 font-hand text-2xl">subjects:</p>
              <ul className="mt-1 grid gap-x-6 sm:grid-cols-2">
                {education.coursework.map((c) => (
                  <li key={c} className="font-hand text-2xl leading-9">
                    <span className="text-lofi-teal">✓</span> {c}
                  </li>
                ))}
              </ul>

              <p className="mt-8 rotate-[-2deg] font-hand text-2xl text-lofi-coral">teacher's note: can't stop building things ✎</p>
            </div>
          </Pop>

          <div>
            <Pop>
              <h3 className="font-display text-3xl font-black">gold stars ★</h3>
              <p className="mt-1 text-lofi-soft">certifications collected along the way</p>
            </Pop>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {certifications.map((c, i) => (
                <Pop key={c.name} delay={i * 90}>
                  <li
                    className="flex h-full items-start gap-3 rounded-2xl border-2 border-lofi-ink bg-lofi-paper p-4 shadow-chunky transition-transform duration-500 [transition-timing-function:cubic-bezier(.34,1.56,.64,1)] hover:-rotate-2 hover:scale-105"
                    data-cursor="✦"
                  >
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-lofi-ink text-xl"
                      style={{ background: STAR_COLORS[i % 4] }}
                      aria-hidden="true"
                    >
                      ★
                    </span>
                    <span>
                      <span className="block font-bold leading-snug">{c.name}</span>
                      <span className="text-sm text-lofi-soft">{c.by}</span>
                    </span>
                  </li>
                </Pop>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
