/**
 * Steward's signature texture: an original geometric lattice inspired by
 * Adinkra symbols of knowledge (interlocking rings around a central diamond).
 * Rendered as a repeating SVG pattern; colour comes from `currentColor`.
 */
export default function AdinkraPattern({
  id,
  className = "",
  size = 56,
}: {
  id: string; // must be unique on the page
  className?: string;
  size?: number;
}) {
  const s = size;
  const h = s / 2;
  const r = s * 0.22;
  return (
    <svg aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            {/* Rings at each corner join up with the next tile */}
            {[
              [0, 0],
              [s, 0],
              [0, s],
              [s, s],
            ].map(([cx, cy]) => (
              <g key={`${cx}-${cy}`}>
                <circle cx={cx} cy={cy} r={r} />
                <circle cx={cx} cy={cy} r={r * 0.45} />
              </g>
            ))}
            {/* Central diamond with a dot */}
            <path d={`M${h} ${h - r} L${h + r} ${h} L${h} ${h + r} L${h - r} ${h} Z`} />
            <circle cx={h} cy={h} r="1.5" fill="currentColor" stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
