import { useEffect, useRef, type CSSProperties } from "react";
import { profile } from "@/data/profile";
import { prefersReducedMotion } from "@/lib/motion";
import { Eq, Pop, SectionTitle } from "../components/bits";

const STAT_COLORS = ["#ffb48f", "#b9a3ee", "#6fcab6", "#f7c548"];

export default function SideA() {
  const vinyl = useRef<HTMLDivElement>(null);

  // The record turns as you scroll: rotation is tied to scroll position, so scrolling back rewinds it.
  useEffect(() => {
    const el = vinyl.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.transform = `rotate(${(window.scrollY * 0.35).toFixed(1)}deg)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="side-a" className="lf-section">
      <div className="lf-wrap">
        <SectionTitle kicker="side a" title="about me" note="(the short version)" />

        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Pop className="relative mx-auto w-full max-w-[22rem]">
            {/* turntable plinth */}
            <div className="relative rounded-[2rem] border-2 border-lofi-ink bg-lofi-peach p-6 shadow-chunky-lg">
              <div ref={vinyl} className="lf-vinyl aspect-square w-full" aria-hidden="true">
                <div className="absolute inset-[33%] grid place-items-center rounded-full border-2 border-lofi-ink bg-lofi-mustard text-center">
                  <span className="font-display text-xl font-black leading-none">SP</span>
                  <span className="-mt-4 font-tape text-[9px] uppercase tracking-widest">side a · 2026</span>
                </div>
              </div>
              {/* tonearm */}
              <div className="absolute right-5 top-4 h-40 w-3 origin-top rotate-[24deg] rounded-full border-2 border-lofi-ink bg-lofi-paper" aria-hidden="true">
                <span className="absolute -bottom-2 -left-1.5 h-5 w-5 rounded-sm border-2 border-lofi-ink bg-lofi-coral" />
              </div>
            </div>
            <p className="mt-6 -rotate-2 text-center font-hand text-2xl text-lofi-soft">scroll to spin the record ↻</p>
          </Pop>

          <div>
            <Pop>
              <p className="font-display text-2xl font-medium leading-snug sm:text-[2rem]">
                I build things that <em className="text-lofi-coral">talk back</em>. At <span className="lf-mark">{profile.org}</span> I
                went from Technology Intern to <span className="lf-mark" style={{ "--mark": "#6fcab6" } as CSSProperties}>Software Developer</span>,
                working on <b>Vaani</b>, a voice AI agent that handles 100+ real conversations a month, plus admin tools and a customer
                dashboard. Before that, I trained GANs to dream up faces at <span className="lf-mark" style={{ "--mark": "#b9a3ee" } as CSSProperties}>DRDO</span>.
              </p>
            </Pop>

            <Pop delay={120} className="mt-8">
              <div className="inline-flex items-center gap-3 rounded-full border-2 border-lofi-ink bg-lofi-paper px-4 py-2 shadow-chunky">
                <Eq playing className="text-lofi-coral" />
                <span className="font-tape text-xs uppercase tracking-widest">now playing:</span>
                <span className="font-hand text-xl">shipping Vaani @ {profile.org}</span>
              </div>
            </Pop>

            <dl className="mt-10 grid grid-cols-2 gap-5">
              {profile.stats.map((s, i) => (
                <Pop key={s.label} delay={160 + i * 90}>
                  <div
                    className="flex h-full flex-col-reverse rounded-2xl border-2 border-lofi-ink p-4 shadow-chunky transition-transform duration-500 [transition-timing-function:cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1 hover:rotate-0 sm:p-5"
                    style={{ background: STAT_COLORS[i % 4], rotate: `${i % 2 ? 2 : -2}deg` }}
                  >
                    <dt className="mt-1 text-sm font-medium leading-snug">{s.label}</dt>
                    <dd className="font-display text-4xl font-black sm:text-5xl">{s.value}</dd>
                  </div>
                </Pop>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
