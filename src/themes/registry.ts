import type { ComponentType } from "react";

export type ThemeId = "matrix" | "lofi";

type ThemeInfo = {
  label: string;
  // Each theme is its own code chunk, loaded only when someone picks it.
  load: () => Promise<{ default: ComponentType }>;
  pageBg: string;
  transition: {
    layers: string[]; // colours that sweep in, last one = the new theme's background
    label: string;
    reveal: "scan" | "lift"; // how the cover leaves once the new theme is underneath
  };
};

export const THEMES: Record<ThemeId, ThemeInfo> = {
  matrix: {
    label: "matrix",
    load: () => import("./matrix/MatrixTheme"),
    pageBg: "#000000",
    transition: {
      layers: ["#00ff41", "#003b12", "#000000"],
      label: "> jacking into the matrix",
      reveal: "scan",
    },
  },
  lofi: {
    label: "lofi",
    load: () => import("./lofi/LofiTheme"),
    pageBg: "#f6eedd",
    transition: {
      layers: ["#b9a3ee", "#ffb48f", "#f6eedd"],
      label: "tuning in to siddharth.fm",
      reveal: "lift",
    },
  },
};

export const THEME_IDS = Object.keys(THEMES) as ThemeId[];
export const DEFAULT_THEME: ThemeId = "matrix";
export const THEME_STORAGE_KEY = "sp-theme";

export const isThemeId = (v: unknown): v is ThemeId => typeof v === "string" && v in THEMES;

// URL (?theme=lofi) wins, then the visitor's last choice, then the default.
export function initialTheme(): ThemeId {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("theme");
    if (isThemeId(fromUrl)) return fromUrl;
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeId(saved)) return saved;
  } catch {
    /* storage blocked: fall through to the default */
  }
  return DEFAULT_THEME;
}
