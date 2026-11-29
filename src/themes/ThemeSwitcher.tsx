import { THEME_IDS } from "./registry";
import { originOf, useTheme } from "./themeContext";

// Floating pill in the bottom-right corner. It restyles itself per theme (see `.ts-*` in index.css).
export default function ThemeSwitcher() {
  const { theme, pending, switchTheme } = useTheme();
  const shown = pending ?? theme; // knob slides to the target right away while the transition plays
  const next = THEME_IDS.find((id) => id !== theme) ?? theme;

  return (
    <button
      type="button"
      className="ts"
      data-active={shown}
      disabled={pending !== null}
      onClick={(e) => switchTheme(next, originOf(e.currentTarget))}
      aria-label={`Switch to the ${next} theme`}
      data-cursor="switch vibe"
    >
      <span className="ts-hint" aria-hidden="true">
        {theme === "matrix" ? "try lofi →" : "back to the matrix →"}
      </span>
      <span className="ts-track" aria-hidden="true">
        <span className="ts-knob" />
        {THEME_IDS.map((id) => (
          <span key={id} className={`ts-opt ${shown === id ? "is-on" : ""}`}>
            {id}
          </span>
        ))}
      </span>
    </button>
  );
}
