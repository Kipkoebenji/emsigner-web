"use client";

import { useEffect, useState } from "react";
import { RequirePermission } from "@/components/RequirePermission";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  UsersTable,
  UsersToolbar,
  usePendingUsersCount,
  useUsers,
  type UsersStatus,
} from "@/features/users";

const PAGE_SIZE = 10;

export default function UsersPage() {
  return (
    <RequirePermission permission="users:manage">
      <UsersContent />
    </RequirePermission>
  );
}

function UsersContent() {
  const [status, setStatus] = useState<UsersStatus>("pending");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);
    return () => window.clearTimeout(timeoutId);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [status, debouncedSearch]);

  const params = {
    status,
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    page,
    pageSize: PAGE_SIZE,
  };
  const usersQuery = useUsers(params);
  const pendingCountQuery = usePendingUsersCount();
  const users = usersQuery.data?.users ?? [];
  const total = usersQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const emptyMessage =
    debouncedSearch.length > 0
      ? "No users match your search"
      : status === "pending"
        ? "No pending users"
        : status === "assigned"
          ? "No assigned users"
          : "No users";

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted">Administration</p>
        <h1 className="text-3xl font-semibold tracking-tight">Users</h1>
      </div>
      <Card className="space-y-5 p-4 sm:p-6">
          <UsersToolbar
            status={status}
            search={search}
            pendingCount={pendingCountQuery.data}
            countLoading={pendingCountQuery.isPending}
            onStatusChange={setStatus}
            onSearchChange={setSearch}
          />

          <div
            id="users-tabpanel"
            aria-labelledby={`users-tab-${status}`}
            className="space-y-4"
            role="tabpanel"
            tabIndex={0}
          >
            <div
              aria-atomic="true"
              aria-live="polite"
              className="sr-only"
              role="status"
            >
              {usersQuery.isFetching
                ? "Loading users"
                : `${total} ${total === 1 ? "user" : "users"} found`}
            </div>

            {usersQuery.isError && (
              <p
                className="rounded-md border border-border px-3 py-2 text-sm"
                role="alert"
              >
                {usersQuery.error.message}
              </p>
            )}

            {usersQuery.data ? (
              <UsersTable
                users={users}
                chairpersonCount={usersQuery.data.chairpersonCount}
                isLoading={usersQuery.isPending}
                emptyMessage={emptyMessage}
              />
            ) : usersQuery.isPending ? (
              <p className="rounded-md border border-border p-6 text-center text-sm text-muted">
                Loading users...
              </p>
            ) : null}

            {usersQuery.data && total > 0 && (
              <nav
                aria-label="User list pagination"
                className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-sm text-muted">
                  Page {page} of {totalPages} ({total}{" "}
                  {total === 1 ? "user" : "users"})
                </p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={page <= 1 || usersQuery.isFetching}
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={page >= totalPages || usersQuery.isFetching}
                    onClick={() =>
                      setPage((current) => Math.min(totalPages, current + 1))
                    }
                  >
                    Next
                  </Button>
                </div>
              </nav>
            )}
          </div>
      </Card>
    </section>
  );
}
