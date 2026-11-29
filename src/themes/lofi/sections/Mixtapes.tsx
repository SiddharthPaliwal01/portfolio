import type { CSSProperties } from "react";
import { skills } from "@/data/profile";
import { Pop, SectionTitle } from "../components/bits";

// Fun names for the skill groups in profile.ts. Unknown groups fall back to their raw name.
const TAPE_NAMES: Record<string, string> = {
  genai: "GenAI bangers",
  machine_learning: "ML deep cuts",
  full_stack: "full-stack grooves",
  data_and_cloud: "data & cloud dub",
  languages: "native tongues",
};
const COLORS = ["#b9a3ee", "#ff7a5c", "#6fcab6", "#f7c548", "#9fd3f2"];

// Each skill group is a cassette; hover one and its reels start turning.
export default function Mixtapes() {
  return (
    <section id="mixtapes" className="lf-section bg-lofi-paper/60">
      <div className="lf-wrap">
        <SectionTitle kicker="the toolbox" title="mixtapes" note="hover to play ▸" />
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Pop key={s.group} delay={(i % 3) * 110}>
              <article className="group">
                <div className="lf-cassette" style={{ "--bg": COLORS[i % COLORS.length], rotate: `${[-2, 1.5, -1, 2, -1.5][i % 5]}deg` } as CSSProperties}>
                  <span className="lf-screw left-2 top-2" />
                  <span className="lf-screw right-2 top-2" />
                  <span className="lf-screw bottom-2 left-2" />
                  <span className="lf-screw bottom-2 right-2" />
                  <div className="lf-cassette-label">
                    <h3 className="truncate font-hand text-2xl font-bold">{TAPE_NAMES[s.group] ?? s.group}</h3>
                    <span className="shrink-0 font-tape text-[10px] uppercase">{s.items.length} trk</span>
                  </div>
                  <div className="lf-cassette-window" aria-hidden="true">
                    <span className="lf-reel" />
                    <span className="lf-reel" />
                  </div>
                </div>
                <ol className="mt-6 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li key={item} className="lf-chip">
                      {item}
                    </li>
                  ))}
                </ol>
              </article>
            </Pop>
          ))}
        </div>
      </div>
    </section>
  );
}
