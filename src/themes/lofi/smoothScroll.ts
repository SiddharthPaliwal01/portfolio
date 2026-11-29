import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { prefersReducedMotion } from "@/lib/motion";

// Lenis eases the page toward where the wheel wants to go (current += (target - current) * lerp),
// which gives the floaty, buttery scroll. Off for reduced-motion visitors.
let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return;
  lenis = new Lenis({ autoRaf: true, lerp: 0.085, anchors: { offset: -90 } });
}

export function stopSmoothScroll() {
  lenis?.destroy();
  lenis = null;
}

/** Current scroll speed in px/frame (0 without Lenis). Used to make things react to fast scrolling. */
export const scrollVelocity = () => lenis?.velocity ?? 0;

export function scrollToTarget(target: string | number) {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === "string" ? -90 : 0, duration: 1.4 });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target });
  else document.querySelector(target)?.scrollIntoView();
}
