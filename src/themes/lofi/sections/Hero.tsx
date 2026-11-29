import type { CSSProperties } from "react";
import { ArrowDown, Download } from "lucide-react";
import { profile } from "@/data/profile";
import MagneticName from "../components/MagneticName";
import StickerField, { type Sticker } from "../components/StickerField";
import { SpinBadge } from "../components/bits";
import { scrollToTarget } from "../smoothScroll";

// Ordered so the first 9 (what phones get) are a good mix of skills and doodles.
const STICKERS: Sticker[] = [
  { label: "Voice AI", bg: "#ffb48f" },
  { label: "☕", bg: "#f7c548", round: true },
  { label: "GenAI", bg: "#b9a3ee" },
  { label: "RAG", bg: "#6fcab6" },
  { label: "🎧", bg: "#9fd3f2", round: true },
  { label: "FastAPI", bg: "#f7a8c4" },
  { label: "Pipecat", bg: "#f7c548" },
  { label: "React", bg: "#9fd3f2" },
  { label: "🌙", bg: "#b9a3ee", round: true },
  { label: "Neo4j", bg: "#6fcab6" },
  { label: "PyTorch", bg: "#ff7a5c" },
  { label: "Next.js", bg: "#fffaf1" },
  { label: "Qdrant", bg: "#ffb48f" },
  { label: "✦", bg: "#f7c548", round: true },
  { label: "Python", bg: "#b9a3ee" },
];

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* soft drifting colour blobs */}
      <div className="lf-blob left-[-8rem] top-[-6rem] h-[26rem] w-[26rem] bg-lofi-lav" aria-hidden="true" />
      <div className="lf-blob right-[-10rem] top-[30%] h-[30rem] w-[30rem] bg-lofi-peach [animation-delay:-5s]" aria-hidden="true" />
      <div className="lf-blob bottom-[-10rem] left-[30%] h-[22rem] w-[22rem] bg-lofi-teal opacity-50 [animation-delay:-9s]" aria-hidden="true" />

      <StickerField items={STICKERS} />

      {/* Content floats above the stickers; gaps let clicks through to them. */}
      <div className="lf-wrap pointer-events-none relative z-10 pb-56 pt-28 sm:pt-36">
        <p className="pointer-events-auto inline-block -rotate-3 font-hand text-3xl text-lofi-soft">hey there, i'm ↘</p>

        <MagneticName
          lines={[profile.firstName, profile.lastName]}
          outlineLine={1}
          className="pointer-events-auto mt-1 w-fit cursor-pointer font-display text-[clamp(3.6rem,17.5vw,11rem)] font-black leading-[0.86] tracking-tight"
        />

        <p className="pointer-events-auto mt-7 max-w-xl text-lg leading-relaxed sm:text-xl">
          a <span className="lf-mark">software developer</span> who builds{" "}
          <span className="lf-mark" style={{ "--mark": "#b9a3ee" } as CSSProperties}>
            voice AI agents
          </span>
          , RAG pipelines and full-stack products. currently shipping <b>Vaani</b> at {profile.org}.
        </p>

        <div className="pointer-events-auto mt-9 flex flex-wrap gap-4">
          <a href={profile.resume} download="Siddharth-Paliwal-Resume.pdf" className="lf-btn lf-btn-hot" data-cursor="grab it">
            <Download size={18} /> grab my resume
          </a>
          <button type="button" onClick={() => scrollToTarget("#postcard")} className="lf-btn" data-cursor="say hi">
            send a postcard ✉
          </button>
        </div>

        <div className="pointer-events-auto absolute right-6 top-40 hidden rotate-6 md:block lg:right-10">
          <SpinBadge text="OPEN TO WORK ✦ GENAI ✦ VOICE AI ✦ " center="🎧" />
        </div>
      </div>

      <p className="pointer-events-none absolute bottom-[11.5rem] right-5 z-10 hidden rotate-[-5deg] font-hand text-2xl text-lofi-soft sm:block">
        psst… these stickers are throwable ↓
      </p>
      <button
        type="button"
        onClick={() => scrollToTarget("#side-a")}
        className="absolute bottom-5 left-1/2 z-10 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border-2 border-lofi-ink bg-lofi-paper shadow-chunky"
        aria-label="Scroll to about"
        data-cursor="scroll"
      >
        <ArrowDown size={18} className="animate-bounce motion-reduce:animate-none" />
      </button>
    </section>
  );
}
