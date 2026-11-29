import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const GLYPHS =
  "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ZXEΛΣ:.=*+<>|";
const CELL = 18; // px per glyph
const FRAME_MS = 45; // ~22fps keeps it cinematic and cheap on phones

const pick = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

// Full-screen falling-glyph background drawn on a <canvas>.
// Pauses when `active` is false or the tab is hidden; draws one still frame for reduced motion.
export default function MatrixRain({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let heads: number[] = []; // current row (fractional) of each column's bright head
    let speeds: number[] = [];
    let lastRow: number[] = [];
    let raf = 0;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(width / CELL);
      heads = Array.from({ length: cols }, () => Math.random() * -(height / CELL));
      speeds = Array.from({ length: cols }, () => 0.45 + Math.random() * 0.75);
      lastRow = Array.from({ length: cols }, () => -1);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
    };

    const step = () => {
      // Translucent black wash: older glyphs fade a little every frame, which makes the trails.
      ctx.fillStyle = "rgba(0, 0, 0, 0.07)";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `500 ${CELL - 3}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textBaseline = "top";

      for (let i = 0; i < heads.length; i++) {
        const row = Math.floor(heads[i]);
        if (row !== lastRow[i] && row >= 0) {
          const x = i * CELL;
          // Turn the previous head green, then draw a new near-white head below it.
          if (row > 0) {
            ctx.fillStyle = "#000";
            ctx.fillRect(x, (row - 1) * CELL, CELL, CELL);
            ctx.fillStyle = "#00ff41";
            ctx.fillText(pick(), x + 2, (row - 1) * CELL);
          }
          ctx.fillStyle = "#e6ffee";
          ctx.fillText(pick(), x + 2, row * CELL);
          lastRow[i] = row;
        }
        heads[i] += speeds[i];
        if (row * CELL > height && Math.random() > 0.97) {
          heads[i] = Math.random() * -12;
          lastRow[i] = -1;
        }
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      step();
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();

    if (prefersReducedMotion()) {
      for (let i = 0; i < 90; i++) step();
      return;
    }

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };
    const onVisibility = () => (document.hidden || !active ? stop() : start());

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    if (active) start();

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`fixed inset-0 -z-20 h-full w-full transition-opacity duration-700 ${active ? "opacity-60" : "opacity-20"}`}
    />
  );
}
