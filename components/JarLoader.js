// Loading indicator: the jam jar filling up and draining on a loop.
// Uses the same shapes as JarIcon. The fill animation lives in
// globals.css (.jar-fill) and pauses for users who prefer reduced motion.
export default function JarLoader({
  label = "Loading…",
  className = "h-20 w-20",
  stroke = "var(--color-ash-950)",
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-4 text-center"
    >
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          {/* Inside of the glass, inset from the outline. */}
          <clipPath id="jar-loader-inside">
            <path d="M6 11h12v8a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z" />
          </clipPath>
        </defs>

        {/* Jam: scales up from the bottom of the jar. */}
        <g clipPath="url(#jar-loader-inside)">
          <rect
            className="jar-fill"
            x="5"
            y="10.5"
            width="14"
            height="9.5"
            fill="var(--color-clay-500)"
          />
        </g>

        {/* Lid */}
        <rect
          x="6"
          y="2.5"
          width="12"
          height="4"
          rx="1.2"
          fill="var(--color-clay-500)"
        />

        {/* Glass */}
        <path
          d="M7 7.5h10v1.2c1.6.8 2.5 2.2 2.5 4V19a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 19v-6.3c0-1.8.9-3.2 2.5-4z"
          fill="none"
          stroke={stroke}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M8 10.25v1.5"
          stroke={stroke}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>

      {label && <p className="font-mono text-sm text-ash-500">{label}</p>}
    </div>
  );
}
