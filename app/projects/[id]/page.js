import Link from "next/link";
import { notFound } from "next/navigation";
import api from "@/lib/api";
import JarIcon from "@/components/JarIcon";

// export const runtime = "edge";

async function getProject(id) {
  try {
    const res = await api.get(`/projects/${id}`);
    return res.data.data || res.data;
  } catch (error) {
    if (error.response?.status === 404) {
      notFound();
    }
    throw error;
  }
}

export default async function ProjectDetail({ params }) {
  const { id } = await params;
  if (id === PLACEHOLDER_ID) {
    notFound();
  }
  const project = await getProject(id);
  const createdAt = project.created?.human || project.created_at;

  return (
    <div className="space-y-12 py-4 md:py-8">
      <Link
        href="/projects"
        className="group inline-flex items-center gap-3 text-sm font-semibold text-ash-600 hover:text-clay-600"
      >
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-ash-300 transition-transform group-hover:-translate-x-1 group-hover:border-clay-500 group-hover:bg-clay-500 group-hover:text-white"
        >
          ←
        </span>
        Back to projects
      </Link>

      <section className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <p className="eyebrow">Project details</p>
          <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-ash-950 md:text-6xl">
            {project.name}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-ash-600">
            {project.description || "No description"}
          </p>
        </div>

        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[2rem] bg-ash-950">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(255,106,19,0.35),transparent_60%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"
          />
          <JarIcon className="relative h-36 w-36" strokeWidth={0.9} />
          <span className="absolute bottom-5 left-5 right-5 truncate rounded-full border border-clay-500/40 bg-clay-500/10 px-3 py-1 text-center font-mono text-xs text-clay-300">
            GET /projects/{project.id}
          </span>
        </div>
      </section>

      <dl className="border-t border-ash-200">
        <div className="grid gap-2 border-b border-ash-200 py-6 md:grid-cols-[14rem_1fr] md:px-4">
          <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-ash-500">
            Project ID
          </dt>
          <dd className="break-all font-mono text-base text-ash-950">
            {project.id}
          </dd>
        </div>
        {createdAt && (
          <div className="grid gap-2 border-b border-ash-200 py-6 md:grid-cols-[14rem_1fr] md:px-4">
            <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-ash-500">
              Created
            </dt>
            <dd className="text-base text-ash-950">{createdAt}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}

// `output: "export"` fails the build if no project pages are generated, so
// fall back to one placeholder page (rendered as "not found") when the API
// is unavailable.
const PLACEHOLDER_ID = "unavailable";

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_API_URL || !process.env.NEXT_PUBLIC_API_TOKEN) {
    console.warn("Project API env vars not set; skipping project pages.");
    return [{ id: PLACEHOLDER_ID }];
  }
  try {
    const res = await api.get("/projects");
    const projects = res.data.data || res.data || [];
    const params = projects
      .filter((project) => project?.id)
      .map((project) => ({ id: project.id.toString() }));
    return params.length > 0 ? params : [{ id: PLACEHOLDER_ID }];
  } catch (error) {
    console.warn("Unable to pre-generate project pages:", error.message);
    return [{ id: PLACEHOLDER_ID }];
  }
}
