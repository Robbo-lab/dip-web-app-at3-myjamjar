// Jam jar mark: orange lid, light glass outline, orange jam filling.
// Designed to sit on a dark (ash-950) background.
export default function JarIcon({ className = "h-7 w-7", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect
        x="6"
        y="2.5"
        width="12"
        height="4"
        rx="1.2"
        fill="var(--color-clay-500)"
      />
      <path
        d="M7 7.5h10v1.2c1.6.8 2.5 2.2 2.5 4V19a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 19v-6.3c0-1.8.9-3.2 2.5-4z"
        fill="none"
        stroke="var(--color-ash-50)"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M6 13.5h12V19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z"
        fill="var(--color-clay-500)"
      />
      <path
        d="M8 10.25v1.5"
        stroke="var(--color-ash-50)"
        strokeWidth={strokeWidth * 0.8}
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
