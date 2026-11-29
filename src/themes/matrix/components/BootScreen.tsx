import { useEffect, useState } from "react";

const LINES = [
  "> booting siddharth.os v2026.11",
  "> establishing secure uplink ............ ok",
  "> loading profile: siddharth_paliwal .... ok",
  "> mounting /experience /projects ........ ok",
  "> access granted.",
];

const CHAR_MS = 9;
const LINE_PAUSE_MS = 140;

// A short, skippable "terminal boot" intro. Shown once per browser session.
export default function BootScreen({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState<string[]>([""]);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let line = 0;
    let char = 0;
    let timer = 0;

    const finish = () => {
      setLeaving(true);
      timer = window.setTimeout(onDone, 450);
    };

    const tick = () => {
      const target = LINES[line];
      char++;
      setShown((prev) => {
        const next = prev.slice();
        next[line] = target.slice(0, char);
        return next;
      });
      if (char < target.length) {
        timer = window.setTimeout(tick, CHAR_MS);
      } else if (line < LINES.length - 1) {
        line++;
        char = 0;
        setShown((prev) => [...prev, ""]);
        timer = window.setTimeout(tick, LINE_PAUSE_MS);
      } else {
        timer = window.setTimeout(finish, 450);
      }
    };
    timer = window.setTimeout(tick, 250);

    const skip = () => {
      window.clearTimeout(timer);
      finish();
    };
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [onDone]);

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black px-4 transition-opacity duration-500 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-xl text-sm leading-7 text-matrix sm:text-base">
        {shown.map((line, i) => (
          <p key={i} className={`whitespace-pre-wrap break-words ${i === LINES.length - 1 ? "glow font-bold" : ""}`}>
            {line}
            {i === shown.length - 1 && <span className="cursor" />}
          </p>
        ))}
        <p className="mt-8 text-xs text-matrix-dim">press any key to skip</p>
      </div>
    </div>
  );
}
