/** Monochrome geometric cover art for project cards, one composition per variant. */
export function ProjectArt({ variant }: { variant: "nova" | "helix" | "pulse" }) {
  return (
    <svg viewBox="0 0 400 250" className="absolute inset-0 size-full text-foreground" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="250" className="fill-surface" />
      {variant === "nova" &&
        Array.from({ length: 7 }).map((_, i) => (
          <circle key={i} cx="200" cy="125" r={18 + i * 17} fill="none" stroke="currentColor" strokeOpacity={0.08 + i * 0.03} strokeWidth="1" />
        ))}
      {variant === "helix" &&
        Array.from({ length: 12 }).map((_, i) => (
          <g key={i}>
            <circle cx={36 + i * 28} cy={125 + Math.sin(i * 0.8) * 55} r="2.5" fill="currentColor" fillOpacity="0.7" />
            <circle cx={36 + i * 28} cy={125 - Math.sin(i * 0.8) * 55} r="2.5" fill="currentColor" fillOpacity="0.35" />
          </g>
        ))}
      {variant === "pulse" &&
        Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={48 + i * 52} y={180 - (i % 3 + 1) * 38} width="24" height={(i % 3 + 1) * 38} fill="currentColor" fillOpacity={0.12 + (i % 3) * 0.08} />
        ))}
      <line x1="0" y1="249.5" x2="400" y2="249.5" stroke="currentColor" strokeOpacity="0.15" />
    </svg>
  );
}
