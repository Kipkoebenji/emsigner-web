"use client";

import type { KeyboardEvent } from "react";
import { Input } from "@/components/ui/input";
import type { UsersStatus } from "../types";

type UsersToolbarProps = {
  status: UsersStatus;
  search: string;
  pendingCount: number | undefined;
  countLoading: boolean;
  onStatusChange: (status: UsersStatus) => void;
  onSearchChange: (search: string) => void;
};

const TABS: { status: UsersStatus; label: string }[] = [
  { status: "pending", label: "Pending" },
  { status: "assigned", label: "Assigned" },
  { status: "all", label: "All" },
];

export function UsersToolbar({
  status,
  search,
  pendingCount,
  countLoading,
  onStatusChange,
  onSearchChange,
}: UsersToolbarProps) {
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const navigation: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
    };
    const tabButtons = Array.from(
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]',
      ) ?? [],
    );
    const currentIndex = tabButtons.indexOf(event.currentTarget);
    let nextIndex: number | undefined;
    if (event.key in navigation) {
      nextIndex =
        (currentIndex + navigation[event.key] + tabButtons.length) %
        tabButtons.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabButtons.length - 1;
    }
    if (nextIndex !== undefined) {
      event.preventDefault();
      const nextTab = tabButtons[nextIndex];
      nextTab?.focus();
      nextTab?.click();
    }
  };

  return (
    <div className="space-y-4">
      <div
        aria-label="User status"
        className="flex flex-wrap gap-2"
        role="tablist"
      >
        {TABS.map((tab) => (
          <button
            key={tab.status}
            id={`users-tab-${tab.status}`}
            aria-controls="users-tabpanel"
            aria-selected={status === tab.status}
            className={`inline-flex min-h-11 items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20 ${
              status === tab.status
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-foreground hover:bg-disabled"
            }`}
            onClick={() => onStatusChange(tab.status)}
            onKeyDown={handleTabKeyDown}
            role="tab"
            tabIndex={status === tab.status ? 0 : -1}
            type="button"
          >
            {tab.label}
            {tab.status === "pending" && (
              <span
                aria-label={
                  countLoading
                    ? "Pending users count loading"
                    : `${pendingCount ?? 0} pending users`
                }
                className={`inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 text-xs ${
                  status === "pending"
                    ? "bg-background text-foreground"
                    : "border border-border text-foreground"
                }`}
              >
                {countLoading ? "…" : pendingCount ?? 0}
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="max-w-md">
        <label
          className="mb-1.5 block text-sm font-medium"
          htmlFor="users-search"
        >
          Search users
        </label>
        <Input
          id="users-search"
          type="search"
          value={search}
          placeholder="Search by name or email"
          onChange={(event) => onSearchChange(event.currentTarget.value)}
        />
      </div>
    </div>
  );
}
