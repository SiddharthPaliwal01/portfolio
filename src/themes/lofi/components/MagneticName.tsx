import { useEffect, useRef, type CSSProperties } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const COLORS = ["#ff7a5c", "#b9a3ee", "#6fcab6", "#f7c548", "#9fd3f2", "#f7a8c4"];
const RADIUS = 170; // px: how close the cursor must be before letters react
const PUSH = 70; // px: how far a letter can be shoved

type Props = { lines: string[]; outlineLine?: number; className?: string };

/**
 * Big name whose letters scatter away from the cursor and spring back.
 * The same idea as the vertex shader on patrickheng.com (distance → force → offset),
 * done on plain <span>s with a tiny spring simulation instead of WebGL.
 * Click it and every letter jumps.
 */
export default function MagneticName({ lines, outlineLine, className = "" }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-letter]"));
    // Spring state per letter: offset (x,y), velocity (vx,vy), resting centre (cx,cy) inside the heading.
    const s = letters.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, cx: 0, cy: 0, near: false }));

    // Resting positions come from layout (offsetLeft/Top), which our transforms don't affect.
    const measure = () =>
      letters.forEach((el, i) => {
        s[i].cx = el.offsetLeft + el.offsetWidth / 2;
        s[i].cy = el.offsetTop + el.offsetHeight / 2;
      });
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);

    const mouse = { x: -1e4, y: -1e4 };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -1e4;
    };
    const jump = () => s.forEach((p, i) => window.setTimeout(() => (p.vy -= 16 + Math.random() * 8), i * 28));
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", jump);

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(root);

    const t0 = performance.now();
    function tick(now: number) {
      if (!visible) {
        raf = 0;
        return;
      }
      const box = root!.getBoundingClientRect();
      const t = (now - t0) / 1000;
      for (let i = 0; i < letters.length; i++) {
        const p = s[i];
        const dx = box.left + p.cx - mouse.x;
        const dy = box.top + p.cy - mouse.y;
        const d = Math.hypot(dx, dy) || 1;
        let tx = 0;
        let ty = Math.sin(t * 1.7 + i * 0.5) * 3; // gentle idle bob, like a slow beat
        const near = d < RADIUS;
        if (near) {
          const f = 1 - d / RADIUS;
          tx += (dx / d) * f * f * PUSH;
          ty += (dy / d) * f * f * PUSH;
        }
        // Spring toward the target, with damping. Low damping = wobbly overshoot.
        p.vx = (p.vx + (tx - p.x) * 0.1) * 0.8;
        p.vy = (p.vy + (ty - p.y) * 0.1) * 0.8;
        p.x += p.vx;
        p.y += p.vy;
        letters[i].style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${(p.x * 0.3).toFixed(1)}deg)`;
        if (near !== p.near) {
          p.near = near;
          letters[i].classList.toggle("is-near", near);
        }
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", jump);
    };
  }, []);

  let n = 0;
  return (
    <h1 ref={ref} aria-label={lines.join(" ")} className={`relative select-none ${className}`} data-cursor="boop">
      {lines.map((line, li) => (
        <span key={line} aria-hidden="true" className={`block whitespace-nowrap ${li === outlineLine ? "lf-outline" : ""}`}>
          {[...line].map((ch, i) => {
            const k = n++;
            return (
              <span
                key={i}
                data-letter
                className="lf-letter"
                style={{ "--c": COLORS[k % COLORS.length], "--d": `${150 + k * 55}ms` } as CSSProperties}
              >
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
