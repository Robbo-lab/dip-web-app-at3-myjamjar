"use client";

import "./globals.css";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center bg-white px-6 text-ash-950">
        <section className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6">
          <p className="font-mono text-7xl font-semibold text-clay-500">Error</p>
          <h1 className="text-4xl font-semibold tracking-tight text-ash-950 md:text-5xl">
            The app ran into an error.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-ash-600">
            {error.message}
          </p>
          <button
            className="button-primary hover:button-primary-hover"
            onClick={() => reset()}
          >
            Retry
          </button>
        </section>
      </body>
    </html>
  );
}
