import Link from "next/link";

import JarIcon from "@/components/JarIcon";

const sections = [
  {
    href: "/users",
    number: "01",
    title: "Users",
    copy: "View the user list, email verification status and sign-up dates.",
  },
  {
    href: "/projects",
    number: "02",
    title: "Projects",
    copy: "Create, edit, and remove projects from a single workspace.",
  },
  {
    href: "/about",
    number: "03",
    title: "About",
    copy: "How the app is built: Next.js App Router, Tailwind CSS and a real API.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-20 py-4 md:space-y-28 md:py-8">
      {/* Hero */}
      <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          <p className="eyebrow">MyJamJar · NMTAFE AT3</p>
          <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-ash-950 md:text-7xl">
            Keep every project in one{" "}
            <span className="relative whitespace-nowrap text-clay-500">
              jar
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-clay-500"
              />
            </span>
            .
          </h1>
          <p className="max-w-xl text-lg leading-8 text-ash-600">
            A Next.js frontend for browsing users and managing projects,
            powered by the MyJamJar API.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/projects" className="button-primary hover:button-primary-hover">
              Open Projects
            </Link>
            <Link href="/users" className="button-secondary">
              Open Users
            </Link>
          </div>
        </div>

        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] bg-ash-950">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(255,106,19,0.35),transparent_60%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"
          />
          <div className="relative">
            <JarIcon className="h-48 w-48 md:h-56 md:w-56" strokeWidth={0.9} />
          </div>
          <span className="absolute left-6 top-6 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-ash-300">
            GET /users
          </span>
          <span className="absolute bottom-6 right-6 rounded-full border border-clay-500/40 bg-clay-500/10 px-3 py-1 font-mono text-xs text-clay-300">
            GET /projects
          </span>
        </div>
      </section>

      {/* Sections */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-ash-950 md:text-3xl">
            What&apos;s inside
          </h2>
          <p className="text-sm text-ash-500">Three routes, one API.</p>
        </div>

        <ul className="border-t border-ash-200">
          {sections.map((section) => (
            <li key={section.href} className="border-b border-ash-200">
              <Link
                href={section.href}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 py-7 hover:bg-ash-50 md:gap-10 md:px-4"
              >
                <span className="font-mono text-3xl font-semibold text-clay-500 md:text-4xl">
                  {section.number}
                </span>
                <span>
                  <span className="block text-xl font-semibold text-ash-950 md:text-2xl">
                    {section.title}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-ash-600 md:text-base">
                    {section.copy}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ash-300 text-ash-950 transition-transform group-hover:translate-x-1 group-hover:border-clay-500 group-hover:bg-clay-500 group-hover:text-white"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
