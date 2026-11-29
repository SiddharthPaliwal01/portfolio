import { useState } from "react";
import { Play } from "lucide-react";
import { experience } from "@/data/profile";
import { Eq, Pop, SectionTitle } from "../components/bits";

const TRACKS = experience.flatMap((job) => job.roles.map((role) => ({ ...role, org: job.org, location: job.location, tags: job.tags })));

// Work history as an album's back cover: each role is a track you can "play" to expand.
export default function Tracklist() {
  const [playing, setPlaying] = useState(0);

  return (
    <section id="tracklist" className="lf-section bg-lofi-paper/60">
      <div className="lf-wrap">
        <SectionTitle kicker="side b" title="the work tapes" note="press play on any track" />

        <div className="grid gap-12 lg:grid-cols-[20rem_1fr]">
          {/* album cover, sticks while you read the tracks */}
          <Pop className="mx-auto w-full max-w-[15rem] sm:max-w-xs lg:sticky lg:top-28 lg:max-w-none lg:self-start">
            <div className="relative aspect-square overflow-hidden rounded-2xl border-2 border-lofi-ink bg-lofi-lav shadow-chunky-lg">
              <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-lofi-peach" />
              <div className="absolute -bottom-16 right-[-3rem] h-56 w-56 rounded-full bg-lofi-teal" />
              <div className="absolute bottom-10 left-8 h-16 w-16 rounded-full bg-lofi-mustard" />
              <div className="relative flex h-full flex-col justify-between p-6">
                <span className="font-tape text-xs uppercase tracking-[0.25em]">siddharth paliwal</span>
                <div>
                  <p className="font-display text-3xl font-black italic leading-none sm:text-4xl">the work tapes</p>
                  <p className="mt-2 font-hand text-2xl">{TRACKS.length} tracks · 2023 → now</p>
                </div>
              </div>
            </div>
          </Pop>

          <ol className="border-t-2 border-lofi-ink">
            {TRACKS.map((t, i) => {
              const open = playing === i;
              return (
                <li key={t.org + t.title} className={`border-b-2 border-dashed border-lofi-ink/40 transition-colors ${open ? "bg-lofi-mustard/30" : ""}`}>
                  <button
                    type="button"
                    className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-3 px-2 py-5 text-left sm:grid-cols-[3rem_1fr_auto] sm:gap-5 sm:px-4"
                    aria-expanded={open}
                    aria-controls={`track-${i}`}
                    onClick={() => setPlaying(open ? -1 : i)}
                    data-cursor={open ? "stop" : "play"}
                  >
                    <span className="font-tape text-sm text-lofi-soft">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="flex flex-wrap items-center gap-2 font-display text-2xl font-bold leading-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                        {t.title}
                        {t.badge && (
                          <span className="rotate-3 rounded-full border-2 border-lofi-ink bg-lofi-coral px-2 py-0.5 font-tape text-[10px] uppercase tracking-widest">
                            {t.badge} ↑
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-sm text-lofi-soft sm:text-base">
                        {t.org} · <span className="sm:hidden">{t.period}</span>
                        <span className="hidden sm:inline">{t.location}</span>
                      </span>
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="hidden font-tape text-sm sm:block">{t.period}</span>
                      <span
                        className={`grid h-11 w-11 place-items-center rounded-full border-2 border-lofi-ink transition-all duration-300 ${
                          open ? "bg-lofi-teal" : "bg-lofi-paper group-hover:scale-110 group-hover:bg-lofi-peach"
                        }`}
                      >
                        {open ? <Eq playing /> : <Play size={16} className="ml-0.5" />}
                      </span>
                    </span>
                  </button>

                  <div id={`track-${i}`} className="lf-collapse" data-open={open}>
                    <div className="overflow-hidden">
                      <div className="px-2 pb-7 sm:pl-[5.25rem] sm:pr-6">
                        <ul className="space-y-2.5 leading-relaxed">
                          {t.bullets.map((b) => (
                            <li key={b} className="flex gap-3">
                              <span className="text-lofi-coral" aria-hidden="true">
                                ♪
                              </span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                          {t.tags.map((tag) => (
                            <li key={tag} className="lf-chip">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
