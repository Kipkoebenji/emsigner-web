"use client";

import { useState } from "react";
import { Download, FileSignature } from "lucide-react";
import { RequirePermission } from "@/components/RequirePermission";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Can, useCan } from "@/features/auth";
import {
  DocumentsTable,
  DocumentsToolbar,
  ErrorState,
  LoadingState,
  onDownloadDocument,
  onSignDocument,
  onUploadDocument,
  StubNotice,
  useDocuments,
  type DocumentStatus,
} from "@/features/documents";

export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<DocumentStatus | "">("");
  const [page, setPage] = useState(1);
  const canSign = useCan("documents:sign");
  const canDownload = useCan("documents:download");
  const documentsQuery = useDocuments({
    ...(status ? { status } : {}),
    search,
    page,
    pageSize: 10,
  });
  const totalPages = Math.max(
    1,
    Math.ceil((documentsQuery.data?.total ?? 0) / 10),
  );

  return (
    <RequirePermission permission="documents:view">
      <section className="mx-auto w-full max-w-7xl space-y-6">
        <StubNotice />
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted">Workspace</p>
          <h1 className="text-3xl font-semibold tracking-tight">Documents</h1>
        </div>
        <Card className="space-y-5 p-5 sm:p-6">
          <DocumentsToolbar
            search={search}
            status={status}
            onSearchChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            onStatusChange={(value) => {
              setStatus(value);
              setPage(1);
            }}
          />
          {documentsQuery.isPending ? (
            <LoadingState label="Loading documents" />
          ) : documentsQuery.isError ? (
            <ErrorState message={documentsQuery.error.message} />
          ) : (
            <>
              <DocumentsTable
                documents={documentsQuery.data.documents}
                caption="Documents matching the selected filters"
                emptyTitle="No documents found"
                emptyDescription="There are no documents matching these filters."
                emptyAction={
                  <Can permission="documents:upload">
                    <Button type="button" onClick={onUploadDocument}>
                      Upload document
                    </Button>
                  </Can>
                }
                renderAction={
                  canSign || canDownload
                    ? (document) => (
                        <div className="flex flex-wrap gap-2">
                          {document.status === "PENDING" && (
                            <Can permission="documents:sign">
                              <Button
                                type="button"
                                onClick={() => onSignDocument(document.id)}
                              >
                                <FileSignature
                                  aria-hidden="true"
                                  className="size-4"
                                />
                                Sign
                              </Button>
                            </Can>
                          )}
                          {document.status === "COMPLETED" && (
                            <Can permission="documents:download">
                              <Button
                                type="button"
                                variant="secondary"
                                onClick={() => onDownloadDocument(document.id)}
                              >
                                <Download aria-hidden="true" className="size-4" />
                                Download
                              </Button>
                            </Can>
                          )}
                        </div>
                      )
                    : undefined
                }
              />
              <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p aria-live="polite" className="text-sm text-muted">
                  {documentsQuery.data.total === 0
                    ? "0 documents"
                    : `Showing ${(page - 1) * 10 + 1}–${Math.min(
                        page * 10,
                        documentsQuery.data.total,
                      )} of ${documentsQuery.data.total}`}
                </p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={page <= 1}
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={page >= totalPages}
                    onClick={() =>
                      setPage((current) => Math.min(totalPages, current + 1))
                    }
                  >
                    Next
                  </Button>
                </div>
              </div>
            </>
          )}
        </Card>
      </section>
    </RequirePermission>
  );
}
