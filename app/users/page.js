"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import JarLoader from "@/components/JarLoader";
import Notice from "@/components/Notice";
import PageHeader, { Highlight } from "@/components/PageHeader";

const PAGE_SIZE = 5;

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    api
      .get("/users")
      .then((res) => {
        setUsers(res.data.data || res.data);
        setCurrentPage(1);
        setSuccess("Users loaded successfully.");
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
        setSuccess("");
      })
      .finally(() => setLoading(false));
  }, []);

  const totalPages = Math.max(1, Math.ceil(users.length / PAGE_SIZE));
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return users.slice(start, start + PAGE_SIZE);
  }, [currentPage, users]);

  const goToPage = (page) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
  };

  const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : "?");

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <JarLoader label="GET /users …" />
      </div>
    );
  }

  return (
    <div className="space-y-12 py-4 md:py-8">
      <PageHeader
        eyebrow="Users"
        title={
          <>
            The user <Highlight>directory</Highlight>.
          </>
        }
        description="Review user records, email details, and created dates."
        stat={{
          value: String(users.length).padStart(2, "0"),
          label: "Total users",
        }}
      />

      {error && (
        <Notice type="error" title="This data could not be loaded.">
          {error}
        </Notice>
      )}

      {!error && success && (
        <Notice type="success" title="Status">
          {success}
        </Notice>
      )}

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-ash-950 md:text-3xl">
            Everyone
          </h2>
          <p className="font-mono text-sm text-ash-500">
            {PAGE_SIZE} per page · page {currentPage}/{totalPages}
          </p>
        </div>

        <div>
          <div className="hidden grid-cols-[2fr_2fr_1fr] gap-6 border-b border-ash-950 px-4 pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-ash-500 md:grid">
            <span>User</span>
            <span>Email</span>
            <span>Created</span>
          </div>

          <ul>
            {paginatedUsers.map((user) => {
              const emailValue =
                typeof user.email === "string"
                  ? user.email
                  : user.email?.address;
              const verified =
                typeof user.email === "object"
                  ? user.email?.verified
                  : undefined;
              const createdValue =
                user.created?.human || user.created?.string || "—";

              return (
                <li
                  key={user.id}
                  className="grid gap-3 border-b border-ash-200 px-4 py-5 hover:bg-ash-50 md:grid-cols-[2fr_2fr_1fr] md:items-center md:gap-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ash-950 font-semibold text-white">
                      {getInitial(user.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-ash-950">{user.name}</p>
                      <p className="truncate font-mono text-xs text-ash-500">
                        {user.id}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="break-all text-sm text-ash-800">
                      {emailValue || "N/A"}
                    </span>
                    {verified !== undefined && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          verified
                            ? "bg-ash-950 text-white"
                            : "bg-ash-200 text-ash-600"
                        }`}
                      >
                        {verified ? "Verified" : "Unverified"}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-ash-600">{createdValue}</p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-center justify-between gap-4 pt-2">
          <button
            className="button-secondary px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ← Previous
          </button>
          <p className="font-mono text-sm text-ash-600">
            <span className="font-semibold text-clay-500">
              {String(currentPage).padStart(2, "0")}
            </span>{" "}
            / {String(totalPages).padStart(2, "0")}
          </p>
          <button
            className="button-secondary px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next →
          </button>
        </div>
      </section>
    </div>
  );
}
