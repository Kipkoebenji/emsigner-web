"use client";

import { useState } from "react";
import { CircleCheck, Clock3, FileSignature, UsersRound } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Can, useSession } from "@/features/auth";
import { RoleSelect, useAssignRole, usePendingUsersCount, useUsers } from "@/features/users";
import {
  ActivityFeed,
  DocumentsTable,
  EmptyState,
  ErrorState,
  LoadingState,
  onUploadDocument,
  StatCard,
  StubNotice,
  useDocumentStats,
  useDocuments,
  useRecentActivity,
} from "@/features/documents";
import type { UserRole } from "@/features/auth";
import type { ManagedUser } from "@/features/users";

export function ChairpersonDashboard() {
  const { data: currentUser } = useSession();
  const statsQuery = useDocumentStats();
  const documentsQuery = useDocuments({ page: 1, pageSize: 8 });
  const activityQuery = useRecentActivity();
  const pendingCountQuery = usePendingUsersCount();
  const pendingUsersQuery = useUsers({
    status: "pending",
    page: 1,
    pageSize: 5,
  });
  const assignRoleMutation = useAssignRole();
  const [roleFeedback, setRoleFeedback] = useState("");

  const assignRole = (user: ManagedUser, role: UserRole | null) => {
    if (user.role === role) {
      return;
    }
    assignRoleMutation.mutate(
      { id: user.id, role },
      {
        onSuccess: () => setRoleFeedback(`Role updated for ${user.fullName}.`),
        onError: (error) => setRoleFeedback(error.message),
      },
    );
  };

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6">
      <StubNotice />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted">Dashboard</p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Chairperson dashboard
          </h1>
          <p className="text-sm leading-6 text-muted">
            Review your organization&apos;s users and documents.
          </p>
        </div>
        <Can permission="documents:upload">
          <Button type="button" onClick={onUploadDocument}>
            Upload document
          </Button>
        </Can>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statsQuery.isPending ? (
          <>
            <LoadingState label="Loading document statistics" />
            <LoadingState label="Loading document statistics" />
            <LoadingState label="Loading document statistics" />
          </>
        ) : statsQuery.isError ? (
          <div className="sm:col-span-2 xl:col-span-3">
            <ErrorState message={statsQuery.error.message} />
          </div>
        ) : (
          <>
            <StatCard label="Pending" number={statsQuery.data.pending} icon={Clock3} />
            <StatCard label="Signed" number={statsQuery.data.signed} icon={FileSignature} />
            <StatCard label="Completed" number={statsQuery.data.completed} icon={CircleCheck} />
          </>
        )}
      </div>

      <Card className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Pending users</h2>
            <p className="text-sm text-muted">
              {pendingCountQuery.isPending
                ? "Loading pending user count..."
                : pendingCountQuery.isError
                  ? "Pending user count unavailable"
                  : `${pendingCountQuery.data} users awaiting a role`}
            </p>
          </div>
          <Link
            className="min-h-11 inline-flex items-center text-sm font-medium underline underline-offset-4"
            href="/users"
          >
            View all
          </Link>
        </div>
        {pendingCountQuery.isError && (
          <ErrorState message={pendingCountQuery.error.message} />
        )}
        {pendingUsersQuery.isPending ? (
          <div aria-live="polite" className="space-y-3" role="status">
            <p className="text-sm text-muted">Loading pending users...</p>
            <div className="h-12 animate-pulse rounded bg-disabled" />
          </div>
        ) : pendingUsersQuery.isError ? (
          <ErrorState message={pendingUsersQuery.error.message} />
        ) : pendingUsersQuery.data.users.length === 0 ? (
          <EmptyState title="No users are waiting for a role" />
        ) : (
          <div className="space-y-3">
            <p
              aria-live="polite"
              className="text-sm text-muted"
              role={roleFeedback ? "status" : undefined}
            >
              {roleFeedback}
            </p>
            {pendingUsersQuery.data.users.map((user) => {
              const isSoleChairperson =
                user.id === currentUser?.id &&
                user.role === "CHAIRPERSON" &&
                pendingUsersQuery.data.chairpersonCount <= 1;
              return (
                <div
                  key={user.id}
                  className="flex flex-col gap-3 rounded-md border border-border p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-medium">{user.fullName}</p>
                    <p className="break-all text-sm text-muted">{user.email}</p>
                  </div>
                  <RoleSelect
                    userName={user.fullName}
                    role={user.role}
                    disabled={assignRoleMutation.isPending || isSoleChairperson}
                    onChange={(role) => assignRole(user, role)}
                  />
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <Card className="space-y-4 p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <FileSignature aria-hidden="true" className="size-5" />
          <h2 className="text-xl font-semibold">Recent documents</h2>
        </div>
        {documentsQuery.isPending ? (
          <div aria-live="polite" className="space-y-3" role="status">
            <p className="text-sm text-muted">Loading recent documents...</p>
            <div className="h-24 animate-pulse rounded bg-disabled" />
          </div>
        ) : documentsQuery.isError ? (
          <ErrorState message={documentsQuery.error.message} />
        ) : (
          <DocumentsTable
            documents={documentsQuery.data.documents}
            caption="Eight most recently created documents"
            emptyTitle="No documents yet"
            emptyDescription={
              currentUser?.role === "CHAIRPERSON"
                ? "Upload your first document to get started."
                : "Documents will appear here when they are available."
            }
            emptyAction={
              <Can permission="documents:upload">
                <Button type="button" onClick={onUploadDocument}>
                  Upload document
                </Button>
              </Can>
            }
          />
        )}
      </Card>

      <Card className="space-y-4 p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <UsersRound aria-hidden="true" className="size-5" />
          <h2 className="text-xl font-semibold">Recent activity</h2>
        </div>
        {activityQuery.isPending ? (
          <div aria-live="polite" className="space-y-3" role="status">
            <p className="text-sm text-muted">Loading recent activity...</p>
            <div className="h-16 animate-pulse rounded bg-disabled" />
          </div>
        ) : activityQuery.isError ? (
          <ErrorState message={activityQuery.error.message} />
        ) : (
          <ActivityFeed items={activityQuery.data} />
        )}
      </Card>
    </section>
  );
}
