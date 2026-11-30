"use client";

import { useMemo, useState } from "react";
import { CheckCheck, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Can } from "@/features/auth";
import { Input } from "@/components/ui/input";
import {
  DocumentsTable,
  ErrorState,
  LoadingState,
  onDownloadDocument,
  StatCard,
  StubNotice,
  useDocumentStats,
  useDocuments,
} from "@/features/documents";

export function SecretaryDashboard() {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const statsQuery = useDocumentStats();
  const documentsQuery = useDocuments({
    status: "COMPLETED",
    search,
    page: 1,
    pageSize: 20,
  });
  const documents = useMemo(() => {
    const result = [...(documentsQuery.data?.documents ?? [])];
    return result.sort((first, second) => {
      const difference =
        new Date(first.updatedAt).getTime() -
        new Date(second.updatedAt).getTime();
      return sortOrder === "newest" ? -difference : difference;
    });
  }, [documentsQuery.data?.documents, sortOrder]);

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6">
      <StubNotice />
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted">Dashboard</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Secretary dashboard
        </h1>
        <p className="text-sm leading-6 text-muted">
          Review completed documents ready for download.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {statsQuery.isPending ? (
          <>
            <LoadingState label="Loading completed document statistics" />
            <LoadingState label="Loading completed document statistics" />
          </>
        ) : statsQuery.isError ? (
          <div className="sm:col-span-2">
            <ErrorState message={statsQuery.error.message} />
          </div>
        ) : (
          <>
            <StatCard
              label="Completed this week"
              number={statsQuery.data.completedThisWeek}
              icon={CheckCheck}
            />
            <StatCard
              label="Total completed"
              number={statsQuery.data.totalCompleted}
              icon={Download}
            />
          </>
        )}
      </div>

      <Card className="space-y-4 p-5 sm:p-6">
        <div>
          <h2 className="text-xl font-semibold">Ready to download</h2>
          <p className="text-sm text-muted">
            Completed documents, ordered by completion date.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              className="mb-1.5 block text-sm font-medium"
              htmlFor="completed-search"
            >
              Search completed documents
            </label>
            <Input
              id="completed-search"
              type="search"
              value={search}
              placeholder="Search title, creator, or signer"
              onChange={(event) => setSearch(event.currentTarget.value)}
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-sm font-medium"
              htmlFor="completed-sort"
            >
              Sort by completion date
            </label>
            <select
              id="completed-sort"
              className="min-h-11 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20"
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(
                  event.currentTarget.value === "oldest" ? "oldest" : "newest",
                )
              }
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>
        {documentsQuery.isPending ? (
          <div aria-live="polite" className="space-y-3" role="status">
            <p className="text-sm text-muted">Loading completed documents...</p>
            <div className="h-24 animate-pulse rounded bg-disabled" />
          </div>
        ) : documentsQuery.isError ? (
          <ErrorState message={documentsQuery.error.message} />
        ) : (
          <DocumentsTable
            documents={documents}
            caption="Completed documents ready for download"
            emptyTitle="No completed documents found"
            renderAction={(document) => (
              <Can permission="documents:download">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => onDownloadDocument(document.id)}
                >
                  Download
                </Button>
              </Can>
            )}
          />
        )}
      </Card>
    </section>
  );
}
