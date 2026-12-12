"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * A panel with a light spotlight and a subtle 3D tilt that follow the pointer.
 * Pointer position is stored as CSS variables on the element itself.
 */
export function SpotlightCell({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--sx", `${px * 100}%`);
    el.style.setProperty("--sy", `${py * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - py) * 6}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 6}deg`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("spotlight-cell relative overflow-hidden bg-background/80 p-8 backdrop-blur", className)}
    >
      <div aria-hidden="true" className="spotlight-glow pointer-events-none absolute inset-0" />
      <div className="relative">{children}</div>
    </div>
  );
}
