import JarIcon from "@/components/JarIcon";

// Status message in the app palette.
// White panel with a border: black for "success", base orange for "error".
// Success shows the jam jar mark; error shows a solid orange "!" badge.
export default function Notice({ type = "success", title, children }) {
  const isError = type === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex items-center gap-4 rounded-2xl px-5 py-4 text-sm ${
        isError
          ? "border-2 border-clay-500 bg-white text-ash-950"
          : "border-2 border-ash-950 bg-white text-ash-950"
      }`}
    >
      {isError ? (
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-clay-500 font-mono text-sm font-bold text-white"
        >
          !
        </span>
      ) : (
        <JarIcon
          className="h-9 w-9 shrink-0"
          stroke="var(--color-ash-950)"
        />
      )}
      <div className="space-y-0.5">
        <p className="font-semibold">{title}</p>
        <p className="text-ash-600">{children}</p>
      </div>
    </div>
  );
}
