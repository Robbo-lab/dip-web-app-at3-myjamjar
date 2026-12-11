"use client";

export default function Error({ error, reset }) {
  return (
    <section className="flex min-h-[60vh] flex-col items-start justify-center gap-6 py-10">
      <p className="font-mono text-7xl font-semibold text-clay-500">Error</p>
      <h1 className="text-4xl font-semibold tracking-tight text-ash-950 md:text-5xl">
        This page could not be loaded.
      </h1>
      <p className="max-w-xl text-lg leading-8 text-ash-600">{error.message}</p>
      <button
        className="button-primary hover:button-primary-hover"
        onClick={() => reset()}
      >
        Try Again
      </button>
    </section>
  );
}
