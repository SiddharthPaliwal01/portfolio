import { useEffect, useState } from "react";
import { Menu, Pause, Play, X } from "lucide-react";
import { Eq } from "../components/bits";
import { isRadioOn, startRadio, stopRadio } from "../radio";
import { scrollToTarget } from "../smoothScroll";

const LINKS = [
  { id: "side-a", label: "about" },
  { id: "tracklist", label: "work" },
  { id: "projects", label: "projects" },
  { id: "mixtapes", label: "skills" },
  { id: "report-card", label: "school" },
  { id: "postcard", label: "say hi" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [radio, setRadio] = useState(isRadioOn);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      stopRadio(); // leaving the theme turns the music off
    };
  }, []);

  const toggleRadio = () => {
    if (radio) stopRadio();
    else startRadio();
    setRadio(!radio);
  };

  const go = (id: string) => {
    setOpen(false);
    scrollToTarget(`#${id}`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border-2 border-lofi-ink bg-lofi-paper/90 py-2 pl-3 pr-2 backdrop-blur transition-all duration-500 ${
          scrolled ? "shadow-chunky" : "shadow-none"
        }`}
      >
        <button type="button" onClick={() => scrollToTarget(0)} className="flex items-center gap-2 font-display text-lg font-black" data-cursor="rewind">
          <span className="relative h-7 w-7 animate-[spin_4s_linear_infinite] rounded-full bg-lofi-ink motion-reduce:animate-none" aria-hidden="true">
            <span className="absolute inset-[9px] rounded-full bg-lofi-coral" />
          </span>
          siddharth<span className="text-lofi-coral">.fm</span>
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
                className="rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:bg-lofi-mustard"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleRadio}
            aria-pressed={radio}
            data-cursor={radio ? "pause" : "play beats"}
            className={`flex items-center gap-2 rounded-full border-2 border-lofi-ink px-3 py-1.5 text-sm font-bold transition-colors ${
              radio ? "bg-lofi-teal" : "bg-lofi-peach"
            }`}
          >
            {radio ? <Pause size={14} /> : <Play size={14} />}
            <span className="hidden sm:inline">lofi radio</span>
            <Eq playing={radio} />
          </button>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border-2 border-lofi-ink bg-lofi-lav lg:hidden"
            aria-expanded={open}
            aria-controls="lofi-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="lofi-menu"
          className="mx-auto mt-2 grid max-w-6xl grid-cols-2 gap-2 rounded-3xl border-2 border-lofi-ink bg-lofi-paper p-3 shadow-chunky lg:hidden"
        >
          {LINKS.map((l, i) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
                className="block rounded-2xl border-2 border-lofi-ink px-4 py-3 font-display text-lg font-bold"
                style={{ background: ["#ffb48f", "#b9a3ee", "#6fcab6", "#f7c548", "#9fd3f2", "#f7a8c4"][i] }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
