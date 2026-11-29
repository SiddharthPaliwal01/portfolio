import { createContext, useContext } from "react";
import type { ThemeId } from "./registry";

export type Origin = { x: number; y: number };

type ThemeContextValue = {
  theme: ThemeId;
  /** The theme being switched to while the transition plays, else null. */
  pending: ThemeId | null;
  /** `origin` is where the colour sweep starts, in viewport pixels (usually the clicked button). */
  switchTheme: (next: ThemeId, origin?: Origin) => void;
};

export const ThemeContext = createContext<ThemeContextValue>({
  theme: "matrix",
  pending: null,
  switchTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

/** Centre of an element, handy as a transition origin. */
export const originOf = (el: Element): Origin => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
