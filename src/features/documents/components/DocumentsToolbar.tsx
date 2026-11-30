"use client";

import { Input } from "@/components/ui/input";
import type { DocumentStatus } from "../types";

type DocumentsToolbarProps = {
  search: string;
  status: DocumentStatus | "";
  onSearchChange: (value: string) => void;
  onStatusChange: (value: DocumentStatus | "") => void;
};

function parseStatus(value: string): DocumentStatus | "" {
  if (value === "PENDING" || value === "SIGNED" || value === "COMPLETED") {
    return value;
  }
  return "";
}

export function DocumentsToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: DocumentsToolbarProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="mb-1.5 block text-sm font-medium" htmlFor="documents-search">
          Search documents
        </label>
        <Input
          id="documents-search"
          type="search"
          value={search}
          placeholder="Search title, creator, or signer"
          onChange={(event) => onSearchChange(event.currentTarget.value)}
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium" htmlFor="documents-status">
          Filter by status
        </label>
        <select
          id="documents-status"
          className="min-h-11 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20"
          value={status}
          onChange={(event) =>
            onStatusChange(parseStatus(event.currentTarget.value))
          }
        >
          <option value="">All statuses</option>
          <option value="PENDING">Pending</option>
          <option value="SIGNED">Signed</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>
    </div>
  );
}
