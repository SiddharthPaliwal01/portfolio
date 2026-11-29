import { useEffect, useRef, useState, type CSSProperties } from "react";
import Matter from "matter-js";
import { prefersReducedMotion } from "@/lib/motion";
import { scrollVelocity } from "../smoothScroll";

const { Engine, Bodies, Body, Composite, Constraint, Vector } = Matter;

export type Sticker = { label: string; bg: string; round?: boolean };

const STEP = 1000 / 60;
const WALL = 400;

/**
 * Skill stickers that fall into the hero and pile up at the bottom.
 * Matter.js does the physics; we just copy each body's position/angle onto its <div> every frame.
 * Visitors can grab and throw them, the cursor nudges them, and fast scrolling makes them hop.
 */
export default function StickerField({ items }: { items: Sticker[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const [reduced] = useState(prefersReducedMotion);
  // Fewer stickers on phones so the pile doesn't swallow the screen.
  const [list] = useState(() => (typeof window !== "undefined" && window.innerWidth < 640 ? items.slice(0, 9) : items));

  useEffect(() => {
    const box = boxRef.current;
    if (!box || reduced) return;
    const nodes = els.current.slice(0, list.length) as HTMLDivElement[];

    const engine = Engine.create({ gravity: { x: 0, y: 1, scale: 0.0011 } });
    const world = engine.world;
    let W = box.clientWidth;
    let H = box.clientHeight;

    // Invisible walls: floor, sides, and a high ceiling so thrown stickers come back.
    const floor = Bodies.rectangle(W / 2, H + WALL / 2, W * 4, WALL, { isStatic: true });
    const left = Bodies.rectangle(-WALL / 2, 0, WALL, H * 6, { isStatic: true });
    const right = Bodies.rectangle(W + WALL / 2, 0, WALL, H * 6, { isStatic: true });
    const ceiling = Bodies.rectangle(W / 2, -H * 2.2, W * 4, WALL, { isStatic: true });
    Composite.add(world, [floor, left, right, ceiling]);

    const sizes = nodes.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight }));
    const bodies = nodes.map((_, i) => {
      const { w, h } = sizes[i];
      const x = w / 2 + 20 + Math.random() * Math.max(1, W - w - 40);
      const y = -120 - i * 75 - Math.random() * 60; // stagger so they rain in one by one
      const opts = { restitution: 0.5, friction: 0.12, frictionAir: 0.014, density: 0.0016, angle: (Math.random() - 0.5) * 0.9 };
      return list[i].round
        ? Bodies.circle(x, y, w / 2, opts)
        : Bodies.rectangle(x, y, w, h, { ...opts, chamfer: { radius: Math.min(h / 2 - 1, 24) } });
    });
    Composite.add(world, bodies);

    // ----- grabbing & throwing (a spring between the pointer and the grabbed point) -----
    const local = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    let grab: { c: Matter.Constraint; pointerId: number; el: HTMLDivElement } | null = null;
    const downHandlers = nodes.map((el, i) => {
      const onDown = (e: PointerEvent) => {
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        const p = local(e);
        const b = bodies[i];
        const c = Constraint.create({
          pointA: p,
          bodyB: b,
          pointB: Vector.rotate(Vector.sub(p, b.position), -b.angle),
          stiffness: 0.1,
          damping: 0.1,
          length: 0,
        });
        Composite.add(world, c);
        grab = { c, pointerId: e.pointerId, el };
        el.classList.add("is-grabbed");
      };
      el.addEventListener("pointerdown", onDown);
      return onDown;
    });

    const mouse = { x: -1e4, y: -1e4, at: 0 };
    const onMove = (e: PointerEvent) => {
      const p = local(e);
      mouse.x = p.x;
      mouse.y = p.y;
      mouse.at = performance.now();
      if (grab && e.pointerId === grab.pointerId) grab.c.pointA = p;
    };
    const onUp = (e: PointerEvent) => {
      if (!grab || e.pointerId !== grab.pointerId) return;
      Composite.remove(world, grab.c);
      grab.el.classList.remove("is-grabbed");
      grab = null;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    // ----- per-frame forces: cursor nudge + scroll hop -----
    let lastHop = 0;
    const nudge = (now: number) => {
      if (now - mouse.at < 90 && !grab) {
        for (const b of bodies) {
          const dx = b.position.x - mouse.x;
          const dy = b.position.y - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < 110) {
            const f = (1 - d / 110) * 0.0035 * b.mass;
            Body.applyForce(b, b.position, { x: (dx / d) * f, y: (dy / d) * f - 0.001 * b.mass });
          }
        }
      }
      const v = scrollVelocity();
      if (Math.abs(v) > 12 && now - lastHop > 260) {
        lastHop = now;
        for (const b of bodies) {
          Body.setVelocity(b, { x: b.velocity.x + (Math.random() - 0.5) * 5, y: b.velocity.y - Math.min(Math.abs(v), 50) * 0.28 });
          Body.setAngularVelocity(b, b.angularVelocity + (Math.random() - 0.5) * 0.2);
        }
      }
    };

    const render = () => {
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        nodes[i].style.transform = `translate3d(${(b.position.x - sizes[i].w / 2).toFixed(1)}px, ${(b.position.y - sizes[i].h / 2).toFixed(1)}px, 0) rotate(${b.angle.toFixed(3)}rad)`;
      }
    };

    // Fixed 60Hz physics steps, independent of the display's refresh rate.
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      acc += Math.min(now - last, 60);
      last = now;
      nudge(now);
      while (acc >= STEP) {
        Engine.update(engine, STEP);
        acc -= STEP;
      }
      render();
    };
    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    // Only simulate while the hero is on screen and the tab is visible.
    let onScreen = true;
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && !document.hidden) start();
      else stop();
    });
    io.observe(box);
    const onVis = () => (document.hidden || !onScreen ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    render();
    start();

    // Keep the walls hugging the hero when the window resizes.
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        W = box.clientWidth;
        H = box.clientHeight;
        Body.setPosition(floor, { x: W / 2, y: H + WALL / 2 });
        Body.setPosition(right, { x: W + WALL / 2, y: 0 });
        Body.setPosition(ceiling, { x: W / 2, y: -H * 2.2 });
        for (const b of bodies) {
          if (b.position.x > W - 20 || b.position.y > H) Body.setPosition(b, { x: Math.min(b.position.x, W - 60), y: Math.min(b.position.y, H - 80) });
        }
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      io.disconnect();
      window.clearTimeout(resizeTimer);
      nodes.forEach((el, i) => el.removeEventListener("pointerdown", downHandlers[i]));
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      Composite.clear(world, false);
      Engine.clear(engine);
    };
  }, [reduced, list]);

  // Reduced motion: no physics, just a tidy, slightly tilted pile at the bottom.
  if (reduced) {
    return (
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-wrap justify-center gap-3 px-4" aria-hidden="true">
        {list.map((s, i) => (
          <StickerFace key={s.label} s={s} style={{ transform: `rotate(${((i * 37) % 14) - 7}deg)` }} />
        ))}
      </div>
    );
  }

  return (
    <div ref={boxRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {list.map((s, i) => (
        <div
          key={s.label}
          ref={(el) => {
            els.current[i] = el;
          }}
          className="lf-sticker" data-cursor="throw me" style={{ transform: "translate3d(-999px,-999px,0)" }}>
          <StickerFace s={s} />
        </div>
      ))}
    </div>
  );
}

function StickerFace({ s, style }: { s: Sticker; style?: CSSProperties }) {
  return s.round ? (
    <span className="h-[68px] w-[68px] rounded-full text-[34px] leading-none" style={{ background: s.bg, ...style }}>
      {s.label}
    </span>
  ) : (
    <span className="whitespace-nowrap rounded-full px-5 py-2.5 font-display text-lg font-bold sm:text-xl" style={{ background: s.bg, ...style }}>
      {s.label}
    </span>
  );
}
