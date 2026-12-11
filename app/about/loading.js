"use client";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-ash-200 border-t-clay-500" />
      <p className="mt-4 font-mono text-sm text-ash-500">Loading content…</p>
    </div>
  );
}
