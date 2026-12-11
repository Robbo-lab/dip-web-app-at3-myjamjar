"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import JarLoader from "@/components/JarLoader";
import Notice from "@/components/Notice";
import PageHeader, { Highlight } from "@/components/PageHeader";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", description: "" });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");

  const fetchProjects = (message = "") => {
    return api
      .get("/projects")
      .then((res) => {
        setProjects(res.data.data || res.data);
        if (message) {
          setSuccess(message);
        }
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
        setSuccess("");
      });
  };

  useEffect(() => {
    fetchProjects().finally(() => setLoading(false));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formMethod = editing ? api.put : api.post;
    const actionLabel = editing ? "updated" : "created";
    const url = editing ? `/projects/${editing}` : "/projects";

    formMethod(url, form)
      .then(() => {
        return fetchProjects(`Project ${actionLabel} successfully.`);
      })
      .then(() => {
        setForm({ name: "", description: "" });
        setEditing(null);
      })
      .catch((err) => {
        setError(err.message);
        setSuccess("");
      });
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) => prev.filter((project) => project.id !== id));
      await fetchProjects("Project deleted successfully.");
      await wait(200);
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  const handleEdit = (project) => {
    setForm({ name: project.name, description: project.description });
    setEditing(project.id);
  };

  return (
    <div className="space-y-12 py-4 md:py-8">
      <PageHeader
        eyebrow="Projects"
        title={
          <>
            Your project <Highlight>workspace</Highlight>.
          </>
        }
        description="Create, update, and review project records from one screen."
        stat={{
          value: loading ? "--" : String(projects.length).padStart(2, "0"),
          label: "Projects",
        }}
      />

      {error && (
        <Notice type="error" title="This action could not be completed.">
          {error}
        </Notice>
      )}

      {!error && success && (
        <Notice type="success" title="Status">
          {success}
        </Notice>
      )}

      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <form
          onSubmit={handleSubmit}
          className={`space-y-6 rounded-[2rem] p-7 md:p-8 lg:sticky lg:top-28 ${
            editing ? "bg-ash-50 ring-2 ring-clay-500" : "bg-ash-50"
          }`}
        >
          <div className="space-y-2">
            <p className="font-mono text-sm font-semibold text-clay-500">
              {editing ? "Editing" : "New"}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-ash-950">
              {editing ? "Edit project" : "Add a project"}
            </h2>
            <p className="text-sm leading-6 text-ash-600">
              Add a name and optional description.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="project-name"
              className="text-sm font-semibold text-ash-800"
            >
              Project name
            </label>
            <input
              id="project-name"
              type="text"
              placeholder="Enter a project name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-ash-300 bg-white px-4 py-3 text-sm focus:border-clay-500 focus:outline-none focus:ring-2 focus:ring-clay-500/30"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="project-description"
              className="text-sm font-semibold text-ash-800"
            >
              Description
            </label>
            <textarea
              id="project-description"
              placeholder="Describe the project (optional)"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="rounded-xl border border-ash-300 bg-white px-4 py-3 text-sm focus:border-clay-500 focus:outline-none focus:ring-2 focus:ring-clay-500/30"
              rows="4"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="button-primary hover:button-primary-hover"
            >
              {editing ? "Update Project" : "Add Project"}
            </button>
            {editing && (
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setForm({ name: "", description: "" });
                }}
                className="button-secondary"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-ash-950 md:text-3xl">
              Current projects
            </h2>
            <p className="text-sm text-ash-500">Select one to view details.</p>
          </div>

          {loading ? (
            <div className="rounded-[2rem] border-2 border-dashed border-ash-200 px-6 py-14">
              <JarLoader label="GET /projects …" />
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-[2rem] border-2 border-dashed border-ash-200 px-6 py-14 text-center">
              <p className="font-mono text-4xl font-semibold text-clay-500">00</p>
              <p className="mt-3 text-lg font-semibold text-ash-950">
                No projects yet.
              </p>
              <p className="mt-1 text-sm text-ash-500">
                Create a project using the form to get started.
              </p>
            </div>
          ) : (
            <ul className="border-t border-ash-200">
              {projects.map((project, index) => (
                <li
                  key={project.id}
                  className={`grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 border-b border-ash-200 py-7 md:grid-cols-[auto_1fr_auto] md:px-4 ${
                    editing === project.id
                      ? "shadow-[inset_3px_0_0_var(--color-clay-500)]"
                      : "hover:bg-ash-50"
                  }`}
                >
                  <span className="font-mono text-3xl font-semibold text-clay-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <Link
                      href={`/projects/${project.id}`}
                      className="group inline-flex items-center gap-2 text-xl font-semibold text-ash-950 hover:text-clay-600"
                    >
                      {project.name}
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                    <p className="mt-1 text-sm leading-6 text-ash-600">
                      {project.description || "No description"}
                    </p>
                  </div>
                  <div className="col-start-2 flex items-start gap-2 md:col-start-3">
                    <button
                      onClick={() => handleEdit(project)}
                      className="button-secondary px-3 py-2 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="inline-flex items-center justify-center rounded-[0.75rem] border border-red-700 bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(10,10,10,0.06)] hover:border-ash-950 hover:bg-ash-950"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
