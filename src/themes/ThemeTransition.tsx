import type { CSSProperties } from "react";
import { THEMES, type ThemeId } from "./registry";
import type { Origin } from "./themeContext";

export type Phase = "idle" | "cover" | "reveal";

// Timings must match the CSS in index.css (.tt-*).
export const LAYER_MS = 700;
export const STAGGER_MS = 90;
export const HOLD_MS = 380;

/**
 * Full-screen overlay that plays between themes:
 * 1. cover:  coloured circles burst out from the clicked point, one after another
 * 2. (the new theme is swapped in underneath while the screen is covered)
 * 3. reveal: the layers peel away. Lofi lifts them like paper sheets, Matrix scans them off top to bottom.
 */
export default function ThemeTransition({ phase, target, origin }: { phase: Phase; target: ThemeId | null; origin: Origin }) {
  if (phase === "idle" || !target) return null;
  const t = THEMES[target].transition;
  const n = t.layers.length;

  return (
    <div
      className={`tt tt-${phase} tt-${t.reveal} tt-to-${target}`}
      style={{ "--x": `${origin.x}px`, "--y": `${origin.y}px`, "--n": n } as CSSProperties}
      aria-hidden="true"
    >
      {t.layers.map((color, i) => (
        <div key={color} className="tt-layer" style={{ background: color, zIndex: i, "--i": i } as CSSProperties} />
      ))}
      <div className="tt-label">
        <span>{t.label}</span>
        {target === "matrix" ? (
          <span className="tt-cursor" />
        ) : (
          <span className="tt-notes">
            <i>♪</i>
            <i>♫</i>
            <i>♪</i>
          </span>
        )}
      </div>
    </div>
  );
}
