import { Rewind } from "lucide-react";
import { profile } from "@/data/profile";
import { Marquee } from "../components/bits";
import { scrollToTarget } from "../smoothScroll";

export default function Footer() {
  return (
    <footer className="relative mt-10 bg-lofi-ink text-lofi-cream">
      <Marquee items={["thanks for tuning in", "stay cozy", "ship good things", "see you next track"]} className="border-lofi-cream bg-lofi-coral text-lofi-ink" />
      <div className="lf-wrap flex flex-col items-start justify-between gap-8 py-14 sm:flex-row sm:items-end">
        <div>
          <p className="font-display text-4xl font-black sm:text-6xl">
            {profile.firstName.toLowerCase()}
            <span className="text-lofi-peach">.fm</span>
          </p>
          <p className="mt-3 font-hand text-2xl text-lofi-cream/80">made with ☕, lofi beats & too many late nights</p>
          <p className="mt-6 font-tape text-xs text-lofi-cream/60">
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
          </p>
        </div>
        <button type="button" onClick={() => scrollToTarget(0)} className="lf-btn lf-btn-sun" data-cursor="rewind">
          <Rewind size={18} /> rewind to the top
        </button>
      </div>
      {/* moon */}
      <div className="absolute right-[12%] top-24 hidden h-16 w-16 rounded-full bg-lofi-mustard shadow-[0_0_60px_rgba(247,197,72,.5)] lg:block" aria-hidden="true">
        <span className="absolute -right-1 -top-1 h-14 w-14 rounded-full bg-lofi-ink" />
      </div>
    </footer>
  );
}
