import * as React from "react";

import { cn } from "@/lib/utils";

/** Decorative orbital rings with glowing nodes, used behind the hero. */
export function OrbitRings({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 flex items-center justify-center", className)}>
      {[320, 480, 640].map((size, i) => (
        <div
          key={size}
          className="absolute rounded-full border border-cyan-400/15"
          style={{ width: size, height: size }}
        >
          <div
            className="animate-orbit absolute inset-0"
            style={{ animationDuration: `${30 + i * 15}s`, animationDirection: i % 2 ? "reverse" : "normal" }}
          >
            <span
              className="absolute left-1/2 -top-1.5 size-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_18px_4px_rgba(103,232,249,0.7)]"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Stylised phone + laptop mockups built from CSS, showing the "every screen" idea. */
export function DeviceStack() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[340px] w-full max-w-[560px]">
      {/* Laptop */}
      <div className="animate-float absolute left-0 top-10 w-[78%]" style={{ animationDelay: "-2s" }}>
        <div className="rounded-t-xl border border-white/15 bg-slate-900/80 p-2 shadow-[0_30px_80px_-20px_rgba(34,211,238,0.35)]">
          <div className="relative h-48 overflow-hidden rounded-md bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950">
            <div className="flex gap-1.5 p-2">
              <span className="size-2 rounded-full bg-rose-400/80" />
              <span className="size-2 rounded-full bg-amber-300/80" />
              <span className="size-2 rounded-full bg-emerald-400/80" />
            </div>
            <div className="grid grid-cols-3 gap-2 px-3">
              <div className="h-14 rounded bg-cyan-400/20" />
              <div className="h-14 rounded bg-violet-400/20" />
              <div className="h-14 rounded bg-pink-400/20" />
            </div>
            <div className="mt-3 space-y-2 px-3">
              <div className="h-2 w-4/5 rounded bg-white/10" />
              <div className="h-2 w-3/5 rounded bg-white/10" />
              <div className="h-2 w-2/3 rounded bg-cyan-300/30" />
            </div>
            <div className="animate-scan absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-cyan-300/10 to-transparent" />
          </div>
        </div>
        <div className="mx-auto h-2 w-[112%] -translate-x-[6%] rounded-b-xl bg-gradient-to-r from-slate-700 via-slate-500 to-slate-700" />
      </div>

      {/* Phone */}
      <div className="animate-float absolute right-0 top-0 w-[38%]" style={{ animationDelay: "-5s" }}>
        <div className="rounded-[2rem] border-4 border-slate-700 bg-slate-950 p-2 shadow-[0_30px_70px_-15px_rgba(167,139,250,0.45)]">
          <div className="flex h-[300px] flex-col gap-3 overflow-hidden rounded-[1.4rem] bg-gradient-to-b from-violet-600/40 via-slate-900 to-slate-950 p-3">
            <div className="mx-auto h-4 w-16 rounded-full bg-black" />
            <div className="h-20 rounded-xl bg-gradient-to-br from-cyan-400/50 to-violet-500/50" />
            <div className="grid grid-cols-2 gap-2">
              <div className="h-14 rounded-lg bg-white/10" />
              <div className="h-14 rounded-lg bg-white/10" />
              <div className="h-14 rounded-lg bg-white/10" />
              <div className="h-14 rounded-lg bg-pink-400/30" />
            </div>
            <div className="mt-auto h-8 rounded-full bg-cyan-300/80" />
          </div>
        </div>
      </div>

      {/* Floating stream alert chip */}
      <div className="animate-float absolute bottom-6 left-6 rounded-lg border border-pink-400/40 bg-slate-950/80 px-3 py-2 text-xs text-pink-200 shadow-lg backdrop-blur" style={{ animationDelay: "-3s" }}>
        <span className="mr-2 inline-block size-2 rounded-full bg-pink-400 align-middle animate-pulse-dot" />
        New subscriber!
      </div>
    </div>
  );
}

/** Scrolling strip of capability keywords. */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-5" aria-hidden="true">
      <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-12 font-mono text-sm uppercase tracking-[0.25em] text-slate-400">
            {item}
            <span className="size-1.5 rounded-full bg-cyan-400/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Generative SVG cover art for project cards, seeded by a variant key. */
export function ProjectArt({ variant }: { variant: "nova" | "helix" | "pulse" }) {
  const id = `art-${variant}`;
  return (
    <svg viewBox="0 0 400 250" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          {variant === "nova" && (<><stop offset="0" stopColor="#0e7490" /><stop offset="1" stopColor="#4c1d95" /></>)}
          {variant === "helix" && (<><stop offset="0" stopColor="#be185d" /><stop offset="1" stopColor="#1e1b4b" /></>)}
          {variant === "pulse" && (<><stop offset="0" stopColor="#0f766e" /><stop offset="1" stopColor="#7c2d12" /></>)}
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.7" cy="0.3" r="0.6">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id})`} />
      <rect width="400" height="250" fill={`url(#${id}-glow)`} />
      {variant === "nova" &&
        Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx="200" cy="125" r={20 + i * 14} fill="none" stroke="white" strokeOpacity={0.12 + (i % 3) * 0.05} strokeWidth="1.2" />
        ))}
      {variant === "helix" &&
        Array.from({ length: 14 }).map((_, i) => (
          <g key={i}>
            <circle cx={30 + i * 26} cy={125 + Math.sin(i * 0.8) * 60} r="5" fill="#f9a8d4" fillOpacity="0.8" />
            <circle cx={30 + i * 26} cy={125 - Math.sin(i * 0.8) * 60} r="5" fill="#c4b5fd" fillOpacity="0.8" />
          </g>
        ))}
      {variant === "pulse" &&
        Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={40 + i * 56} y={180 - (i % 3 + 1) * 40} width="28" height={(i % 3 + 1) * 40} rx="4" fill="white" fillOpacity="0.14" />
        ))}
    </svg>
  );
}

/** Generic gradient orb used as a soft background glow. */
export function GlowOrb({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-drift pointer-events-none absolute rounded-full blur-3xl", className)}
    />
  );
}
