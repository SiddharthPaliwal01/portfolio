import { Suspense, lazy, useCallback, useLayoutEffect, useMemo, useRef, useState, type ComponentType, type LazyExoticComponent } from "react";
import ThemeSwitcher from "@/themes/ThemeSwitcher";
import ThemeTransition, { HOLD_MS, LAYER_MS, STAGGER_MS, type Phase } from "@/themes/ThemeTransition";
import { THEMES, THEME_IDS, THEME_STORAGE_KEY, initialTheme, type ThemeId } from "@/themes/registry";
import { ThemeContext, type Origin } from "@/themes/themeContext";
import { prefersReducedMotion } from "@/lib/motion";

// One lazy component per theme, created once.
const LAZY = Object.fromEntries(THEME_IDS.map((id) => [id, lazy(THEMES[id].load)])) as Record<
  ThemeId,
  LazyExoticComponent<ComponentType>
>;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(initialTheme);
  const [pending, setPending] = useState<ThemeId | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [origin, setOrigin] = useState<Origin>({ x: 0, y: 0 });
  const [announce, setAnnounce] = useState("");
  const busy = useRef(false);

  // Theme-scoped page styles (body colours, fonts, scrollbars) key off <html data-theme>.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEMES[theme].pageBg);
  }, [theme]);

  const switchTheme = useCallback(
    async (next: ThemeId, from?: Origin) => {
      if (busy.current || next === theme) return;
      busy.current = true;
      const reduce = prefersReducedMotion();
      const layers = THEMES[next].transition.layers.length;
      const coverMs = reduce ? 220 : LAYER_MS + STAGGER_MS * (layers - 1) + 40;

      setOrigin(from ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 });
      setPending(next);
      setPhase("cover");

      // Load the next theme's code while the colours sweep in, so the swap is instant.
      await Promise.all([THEMES[next].load(), wait(coverMs)]);

      setTheme(next);
      window.scrollTo({ top: 0, behavior: "instant" });
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
        const url = new URL(window.location.href);
        url.searchParams.set("theme", next);
        url.hash = "";
        window.history.replaceState(null, "", url);
      } catch {
        /* storage or history blocked: the switch still works for this visit */
      }

      await wait(reduce ? 60 : HOLD_MS);
      setPhase("reveal");
      await wait(reduce ? 220 : LAYER_MS + STAGGER_MS * (layers - 1) + 60);
      setPhase("idle");
      setPending(null);
      setAnnounce(`Switched to the ${next} theme`);
      busy.current = false;
    },
    [theme],
  );

  const ctx = useMemo(() => ({ theme, pending, switchTheme }), [theme, pending, switchTheme]);
  const Theme = LAZY[theme];

  return (
    <ThemeContext.Provider value={ctx}>
      <Suspense fallback={<div className="min-h-screen" style={{ background: THEMES[theme].pageBg }} />}>
        <Theme key={theme} />
      </Suspense>
      <ThemeSwitcher />
      <ThemeTransition phase={phase} target={pending} origin={origin} />
      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>
    </ThemeContext.Provider>
  );
}
