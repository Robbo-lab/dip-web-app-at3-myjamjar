// Editorial page header: eyebrow, large headline, intro copy and an
// optional black stat panel on the right.
export default function PageHeader({ eyebrow, title, description, stat }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-8 border-b border-ash-200 pb-10">
      <div className="max-w-3xl space-y-5">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-ash-950 md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-xl text-lg leading-8 text-ash-600">
            {description}
          </p>
        )}
      </div>

      {stat && (
        <div className="relative overflow-hidden rounded-[1.5rem] bg-ash-950 px-7 py-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,106,19,0.35),transparent_60%)]"
          />
          <p className="relative font-mono text-5xl font-semibold text-clay-500">
            {stat.value}
          </p>
          <p className="relative mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-ash-400">
            {stat.label}
          </p>
        </div>
      )}
    </header>
  );
}

// Orange underlined word used inside headlines.
export function Highlight({ children }) {
  return (
    <span className="relative whitespace-nowrap text-clay-500">
      {children}
      <span
        aria-hidden="true"
        className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-clay-500"
      />
    </span>
  );
}
