import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * A soft blob that trails the real cursor (eased, not glued) and grows into a
 * little bubble with a hint ("throw me", "open", …) over anything that has data-cursor.
 * Mouse/trackpad only: touch screens don't get it.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled] = useState(() => window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion());

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current!;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const onOver = (e: PointerEvent) => {
      const hit = (e.target as Element | null)?.closest?.("[data-cursor], a, button");
      setLabel(hit ? (hit.getAttribute("data-cursor") ?? (hit.tagName === "A" ? "open" : "click")) : null);
    };
    const tick = () => {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={ref} className={`lf-cursor ${label ? "is-big" : ""}`} aria-hidden="true">
      <span>{label}</span>
    </div>
  );
}
