"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-start justify-center gap-6 py-10">
      <p className="font-mono text-8xl font-semibold text-clay-500">404</p>
      <h1 className="text-4xl font-semibold tracking-tight text-ash-950 md:text-5xl">
        This page was not found.
      </h1>
      <p className="max-w-xl text-lg leading-8 text-ash-600">
        The link may be out of date, or the page may have moved.
      </p>
      <Link href="/" className="button-primary hover:button-primary-hover">
        Go Back Home
      </Link>
    </section>
  );
}
