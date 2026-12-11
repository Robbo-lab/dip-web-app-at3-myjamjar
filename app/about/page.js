import PageHeader, { Highlight } from "@/components/PageHeader";

const stack = [
  {
    number: "01",
    title: "Next.js 16",
    copy: "App Router, streaming boundaries, and modern build tooling.",
  },
  {
    number: "02",
    title: "Tailwind CSS",
    copy: "Utility-first styling for tighter spacing, hierarchy, and consistency.",
  },
  {
    number: "03",
    title: "API exploration",
    copy: "Users and projects flows to exercise async UI states.",
  },
];

export default function About() {
  return (
    <div className="space-y-16 py-4 md:space-y-20 md:py-8">
      <PageHeader
        eyebrow="About"
        title={
          <>
            Built to explore modern App Router patterns against a{" "}
            <Highlight>real API</Highlight>.
          </>
        }
        description="The app combines multitenant API workflows, UI state management, and server-client boundaries in a compact Next.js frontend. It is designed as a practical workspace rather than a brochure site."
      />

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-ash-950 md:text-3xl">
            The stack
          </h2>
          <p className="text-sm text-ash-500">What it&apos;s made of.</p>
        </div>

        <ul className="border-t border-ash-200">
          {stack.map((item) => (
            <li
              key={item.title}
              className="grid grid-cols-[auto_1fr] items-center gap-6 border-b border-ash-200 py-7 md:gap-10 md:px-4"
            >
              <span className="font-mono text-3xl font-semibold text-clay-500 md:text-4xl">
                {item.number}
              </span>
              <span>
                <span className="block text-xl font-semibold text-ash-950 md:text-2xl">
                  {item.title}
                </span>
                <span className="mt-1 block text-sm leading-6 text-ash-600 md:text-base">
                  {item.copy}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative overflow-hidden rounded-[2rem] bg-ash-950 px-7 py-10 md:px-12">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(255,106,19,0.35),transparent_55%)]"
        />
        <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-ash-400">
          Dependencies
        </p>
        <p className="relative mt-4 font-mono text-lg leading-9 text-ash-100 md:text-xl">
          next <span className="text-clay-500">16</span> · react{" "}
          <span className="text-clay-500">18</span> · tailwindcss{" "}
          <span className="text-clay-500">4</span> · axios{" "}
          <span className="text-clay-500">1</span>
        </p>
      </section>
    </div>
  );
}
