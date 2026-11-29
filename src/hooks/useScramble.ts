import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

// ASCII only, so every glyph has the same width in a monospace font and nothing shifts.
const GLYPHS = "!<>-_\\/[]{}=+*^?#01ABCDEFXZ$%&";

function scramble(text: string, progress: number) {
  const revealed = Math.floor(progress * text.length);
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    out += c === " " || i < revealed ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
  }
  return out;
}

// Decodes `text` from random glyphs into the real string once `start` is true.
export function useScramble(text: string, start: boolean, { duration = 900, delay = 0 } = {}) {
  const [out, setOut] = useState(() => (prefersReducedMotion() ? text : scramble(text, 0)));

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      setOut(text);
      return;
    }
    // A timer (not requestAnimationFrame) drives this so the text always resolves,
    // even if the tab was in the background when the animation started.
    const begin = performance.now() + delay;
    let timer = 0;
    const frame = () => {
      const progress = Math.min(1, Math.max(0, (performance.now() - begin) / duration));
      setOut(scramble(text, progress));
      if (progress < 1) timer = window.setTimeout(frame, 40); // ~25fps reads as "glitchy" on purpose
    };
    timer = window.setTimeout(frame, 0);
    return () => window.clearTimeout(timer);
  }, [start, text, duration, delay]);

  return out;
}
