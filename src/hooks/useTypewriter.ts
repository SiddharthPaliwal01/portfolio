import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

// Types each phrase, holds it, deletes it, and moves to the next one, forever.
export function useTypewriter(phrases: string[], enabled: boolean, typeMs = 55, deleteMs = 25, holdMs = 1900) {
  const [text, setText] = useState("");
  const key = phrases.join("|");

  useEffect(() => {
    if (!enabled) return;
    if (prefersReducedMotion()) {
      setText(phrases[0]);
      return;
    }
    let index = 0;
    let length = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const phrase = phrases[index];
      if (!deleting) {
        length++;
        setText(phrase.slice(0, length));
        if (length === phrase.length) {
          deleting = true;
          timer = window.setTimeout(tick, holdMs);
          return;
        }
        timer = window.setTimeout(tick, typeMs);
      } else {
        length--;
        setText(phrase.slice(0, length));
        if (length === 0) {
          deleting = false;
          index = (index + 1) % phrases.length;
          timer = window.setTimeout(tick, 350);
          return;
        }
        timer = window.setTimeout(tick, deleteMs);
      }
    };

    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` stands in for `phrases`
  }, [enabled, key, typeMs, deleteMs, holdMs]);

  return text;
}
