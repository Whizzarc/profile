"use client";

import { useEffect } from "react";

/**
 * Fixed, full-viewport background with cursor-driven parallax layers.
 * The pointer position is smoothed and written to --mx / --my (0..1) on <html>,
 * which every layer below reads to move at its own depth.
 */
export function CursorField() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let targetX = 0.5;
    let targetY = 0.5;
    let currentX = 0.5;
    let currentY = 0.5;
    let frame = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      root.style.setProperty("--mx", currentX.toFixed(4));
      root.style.setProperty("--my", currentY.toFixed(4));
      const settled = Math.abs(targetX - currentX) + Math.abs(targetY - currentY) < 0.0005;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX / window.innerWidth;
      targetY = event.clientY / window.innerHeight;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Cursor spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(640px circle at calc(var(--mx, 0.5) * 100%) calc(var(--my, 0.5) * 100%), var(--spot), transparent 62%)",
        }}
      />
      {/* Grid moves slowest (farthest back) */}
      <div
        className="grid-overlay absolute -inset-10 opacity-70"
        style={{
          transform:
            "translate3d(calc((var(--mx, 0.5) - 0.5) * -30px), calc((var(--my, 0.5) - 0.5) * -30px), 0)",
        }}
      />
      {/* Soft orbs at mid and near depth */}
      <div
        className="absolute left-[8%] top-[12%] size-[30rem] rounded-full bg-foreground/[0.06] blur-3xl"
        style={{
          transform:
            "translate3d(calc((var(--mx, 0.5) - 0.5) * 120px), calc((var(--my, 0.5) - 0.5) * 120px), 0)",
        }}
      />
      <div
        className="absolute bottom-[5%] right-[4%] size-[26rem] rounded-full bg-foreground/[0.045] blur-3xl"
        style={{
          transform:
            "translate3d(calc((var(--mx, 0.5) - 0.5) * -220px), calc((var(--my, 0.5) - 0.5) * -220px), 0)",
        }}
      />
      {/* Fine scan line that tracks the pointer vertically */}
      <div
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
        style={{ top: "calc(var(--my, 0.5) * 100%)" }}
      />
    </div>
  );
}
