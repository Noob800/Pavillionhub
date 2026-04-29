interface PavillionMarkProps {
  size?: number;
  className?: string;
}

export function PavillionMark({ size = 40, className = "" }: PavillionMarkProps) {
  const id = `pm-${size}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Pavillion Hub"
    >
      <defs>
        {/* Main blue-to-teal gradient — top-left bright, bottom-right deep */}
        <linearGradient id={`${id}-stem`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="45%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>

        {/* Bowl gradient — teal highlight on the outside curve */}
        <linearGradient id={`${id}-bowl`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="40%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>

        {/* Glow filter on the whole mark */}
        <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
          <feFlood floodColor="#3B82F6" floodOpacity="0.35" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="shadow" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── Dark background rounded square ─────────────────── */}
      <rect width="100" height="100" rx="22" fill="#0F172A" />

      {/* ── Subtle inner border (premium depth) ───────────── */}
      <rect
        x="1.5" y="1.5" width="97" height="97" rx="21"
        stroke="white" strokeOpacity="0.06" strokeWidth="1.5" fill="none"
      />

      {/* ── P stem (vertical bar) ──────────────────────────── */}
      <rect
        x="20" y="14" width="15" height="72"
        rx="5"
        fill={`url(#${id}-stem)`}
        filter={`url(#${id}-glow)`}
      />

      {/* ── Stem left-edge inner highlight (3-D depth) ─────── */}
      <rect
        x="22" y="14" width="4" height="72"
        rx="2"
        fill="white" opacity="0.10"
      />

      {/* ── P bowl outer shape ─────────────────────────────── */}
      {/*   M 35 14   → right edge of stem, top
            H 61      → go right along the top
            C 83 14 83 53 61 53 → cubic bezier: bowl curves out then back
            H 35      → close back to stem edge
            Z         → fill closed */}
      <path
        d="M35 14 H61 C83 14 83 53 61 53 H35 Z"
        fill={`url(#${id}-bowl)`}
        filter={`url(#${id}-glow)`}
      />

      {/* ── Bowl inner counter cutout (the hollow inside the P bowl) */}
      <path
        d="M35 26 H59 C71 26 71 41 59 41 H35 Z"
        fill="#0F172A"
      />

      {/* ── Inner bowl highlight arc (bright top edge of the curve) */}
      <path
        d="M42 26 H59 C68 26 68 31 64 32"
        stroke="white" strokeOpacity="0.18" strokeWidth="2"
        fill="none" strokeLinecap="round"
      />

      {/* ── Circuit detail nodes at top-right of bowl ──────── */}
      {/* Node 1 — at the apex of bowl's outer curve */}
      <circle cx="75" cy="17" r="2.8" fill="#93C5FD" opacity="0.90" />
      {/* Node 2 — further along, secondary node */}
      <circle cx="82" cy="23" r="1.8" fill="#7DD3FC" opacity="0.75" />
      {/* Node 3 — micro node, trace end */}
      <circle cx="79" cy="14" r="1.2" fill="#BAE6FD" opacity="0.55" />
      {/* Trace line between nodes 1 and 2 */}
      <line
        x1="75" y1="17" x2="82" y2="23"
        stroke="#93C5FD" strokeWidth="1.2"
        strokeLinecap="round" opacity="0.60"
      />
      {/* Trace line from node 3 to node 1 */}
      <line
        x1="79" y1="14" x2="75" y2="17"
        stroke="#BAE6FD" strokeWidth="0.9"
        strokeLinecap="round" opacity="0.45"
      />
    </svg>
  );
}
