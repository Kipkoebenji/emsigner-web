import type { ReactNode } from "react";
import type { Document } from "../types";
import { EmptyState } from "./EmptyState";
import { StatusBadge } from "./StatusBadge";

type DocumentsTableProps = {
  documents: Document[];
  caption: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  renderAction?: (document: Document) => ReactNode;
};

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Unknown date"
    : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
}

export function DocumentsTable({
  documents,
  caption,
  emptyTitle = "No documents found",
  emptyDescription,
  emptyAction,
  renderAction,
}: DocumentsTableProps) {
  if (documents.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto rounded-lg border border-border md:block">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-disabled text-xs font-semibold uppercase tracking-wide">
            <tr>
              <th className="px-4 py-3" scope="col">Document</th>
              <th className="px-4 py-3" scope="col">Status</th>
              <th className="px-4 py-3" scope="col">Created</th>
              <th className="px-4 py-3" scope="col">Created by</th>
              {renderAction && (
                <th className="px-4 py-3" scope="col">Action</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {documents.map((document) => (
              <tr key={document.id}>
                <th className="px-4 py-4 font-medium" scope="row">
                  {document.title}
                </th>
                <td className="px-4 py-4">
                  <StatusBadge status={document.status} />
                </td>
                <td className="px-4 py-4">
                  <time dateTime={document.createdAt}>
                    {formatDate(document.createdAt)}
                  </time>
                </td>
                <td className="px-4 py-4">{document.createdBy.fullName}</td>
                {renderAction && (
                  <td className="px-4 py-4">{renderAction(document)}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-3 md:hidden" aria-label={caption}>
        {documents.map((document) => (
          <article
            key={document.id}
            className="space-y-3 rounded-lg border border-border p-4"
          >
            <h3 className="font-semibold leading-6">{document.title}</h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="font-medium">Status</dt>
              <dd><StatusBadge status={document.status} /></dd>
              <dt className="font-medium">Created</dt>
              <dd>
                <time dateTime={document.createdAt}>
                  {formatDate(document.createdAt)}
                </time>
              </dd>
              <dt className="font-medium">Created by</dt>
              <dd>{document.createdBy.fullName}</dd>
            </dl>
            {renderAction && (
              <div className="border-t border-border pt-3">
                {renderAction(document)}
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
