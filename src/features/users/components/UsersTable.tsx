"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { UserRole } from "@/features/auth";
import { useSession } from "@/features/auth";
import { Button } from "@/components/ui/button";
import { useAssignRole } from "../hooks/use-assign-role";
import type { ManagedUser } from "../types";
import { RoleBadge } from "./RoleBadge";
import { RoleSelect } from "./RoleSelect";

type UsersTableProps = {
  users: ManagedUser[];
  chairpersonCount: number;
  isLoading: boolean;
  emptyMessage: string;
};

type RoleChange = {
  user: ManagedUser;
  role: UserRole | null;
};

function relativeDate(value: string): string {
  const timestamp = new Date(value).getTime();
  if (!Number.isFinite(timestamp)) {
    return "Unknown";
  }

  const difference = timestamp - Date.now();
  const absoluteDifference = Math.abs(difference);
  const units: { limit: number; size: number; unit: Intl.RelativeTimeFormatUnit }[] = [
    { limit: 60_000, size: 1_000, unit: "second" },
    { limit: 3_600_000, size: 60_000, unit: "minute" },
    { limit: 86_400_000, size: 3_600_000, unit: "hour" },
    { limit: 2_592_000_000, size: 86_400_000, unit: "day" },
    { limit: 31_536_000_000, size: 2_592_000_000, unit: "month" },
    { limit: Number.POSITIVE_INFINITY, size: 31_536_000_000, unit: "year" },
  ];
  const selected = units.find((unit) => absoluteDifference < unit.limit);
  if (!selected) {
    return "Unknown";
  }
  return new Intl.RelativeTimeFormat(undefined, { numeric: "auto" }).format(
    Math.round(difference / selected.size),
    selected.unit,
  );
}

function RoleChangeDialog({
  change,
  pending,
  onCancel,
  onConfirm,
}: {
  change: RoleChange | null;
  pending: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (change && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLButtonElement>("[data-confirm-role]")?.focus();
    } else if (!change && dialog.open) {
      dialog.close();
    }
  }, [change]);

  const trapFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") {
      return;
    }
    const dialog = event.currentTarget;
    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="role-change-title"
      aria-describedby="role-change-description"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-border bg-background p-0 text-foreground backdrop:bg-foreground/30"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onKeyDown={trapFocus}
    >
      {change && (
        <div className="space-y-5 p-6">
          <div className="space-y-2">
            <h2 id="role-change-title" className="text-xl font-semibold">
              Confirm role change
            </h2>
            <p id="role-change-description" className="text-sm leading-6 text-muted">
              {change.role === null
                ? `Revoke ${change.user.fullName}'s current role? They will return to the pending users list.`
                : `Change ${change.user.fullName}'s role to ${change.role.toLowerCase()}?`}
            </p>
          </div>
          <div className="flex flex-col-reverse justify-end gap-2 sm:flex-row">
            <Button
              type="button"
              variant="secondary"
              disabled={pending}
              onClick={onCancel}
            >
              Cancel
            </Button>
            <Button
              type="button"
              loading={pending}
              data-confirm-role=""
              onClick={onConfirm}
            >
              {change.role === null ? "Revoke role" : "Confirm change"}
            </Button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function UsersTable({
  users,
  chairpersonCount,
  isLoading,
  emptyMessage,
}: UsersTableProps) {
  const { data: currentUser } = useSession();
  const assignRoleMutation = useAssignRole();
  const [dialogChange, setDialogChange] = useState<RoleChange | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const updateRole = (change: RoleChange, confirm = false) => {
    if (change.user.role !== null && !confirm) {
      setDialogChange(change);
      setFeedback(null);
      return;
    }
    assignRoleMutation.mutate(
      { id: change.user.id, role: change.role },
      {
        onSuccess: () => {
          setDialogChange(null);
          setFeedback({
            type: "success",
            message: `Role updated for ${change.user.fullName}.`,
          });
        },
        onError: (error) => {
          setDialogChange(null);
          setFeedback({ type: "error", message: error.message });
        },
      },
    );
  };

  const handleRoleChange = (user: ManagedUser, role: UserRole | null) => {
    if (role === user.role) {
      return;
    }
    setFeedback(null);
    updateRole({ user, role });
  };

  const renderRoleControls = (user: ManagedUser) => {
    const isSoleChairperson =
      user.id === currentUser?.id &&
      user.role === "CHAIRPERSON" &&
      chairpersonCount <= 1;
    const rowPending =
      assignRoleMutation.isPending &&
      assignRoleMutation.variables?.id === user.id;
    const tooltipId = `sole-chairperson-${user.id}`;

    return (
      <div className="flex flex-col items-start gap-2">
        <RoleBadge role={user.role} />
        <span
          className="block w-full"
          title={
            isSoleChairperson
              ? "You are the only chairperson and cannot change your own role."
              : undefined
          }
        >
          <RoleSelect
            userName={user.fullName}
            role={user.role}
            disabled={isSoleChairperson || assignRoleMutation.isPending}
            describedBy={isSoleChairperson ? tooltipId : undefined}
            onChange={(role) => handleRoleChange(user, role)}
          />
        </span>
        {isSoleChairperson && (
          <span id={tooltipId} className="text-xs text-muted">
            Only chairperson; role changes are disabled.
          </span>
        )}
        {rowPending && (
          <span className="text-xs text-muted" role="status">
            Updating role...
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div
        aria-atomic="true"
        aria-live={feedback?.type === "error" ? "assertive" : "polite"}
        className="min-h-0"
      >
        {feedback && (
          <p
            className="rounded-md border border-border px-3 py-2 text-sm text-foreground"
            role={feedback.type === "error" ? "alert" : "status"}
          >
            {feedback.message}
          </p>
        )}
      </div>

      {users.length === 0 && !isLoading && (
        <p className="rounded-md border border-border p-6 text-center text-sm text-muted">
          {emptyMessage}
        </p>
      )}

      {(users.length > 0 || isLoading) && (
        <>
          <div className="hidden overflow-x-auto rounded-lg border border-border md:block">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <caption className="sr-only">User accounts and role management</caption>
              <thead className="bg-disabled text-xs font-semibold uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3" scope="col">Name</th>
                  <th className="px-4 py-3" scope="col">Email</th>
                  <th className="px-4 py-3" scope="col">Phone</th>
                  <th className="px-4 py-3" scope="col">Registered</th>
                  <th className="px-4 py-3" scope="col">Role</th>
                  <th className="px-4 py-3" scope="col">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((user) => (
                  <tr key={user.id}>
                    <th className="px-4 py-4 font-medium" scope="row">
                      {user.fullName}
                    </th>
                    <td className="px-4 py-4">{user.email}</td>
                    <td className="px-4 py-4">{user.phone}</td>
                    <td className="px-4 py-4">
                      <time dateTime={user.createdAt}>
                        {relativeDate(user.createdAt)}
                      </time>
                    </td>
                    <td className="px-4 py-4">{renderRoleControls(user)}</td>
                    <td className="px-4 py-4 text-muted">
                      {user.role === null ? "Assign access" : "Change or revoke role"}
                    </td>
                  </tr>
                ))}
                {isLoading && users.length === 0 && (
                  <tr>
                    <td className="px-4 py-6 text-muted" colSpan={6}>
                      Loading users...
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {users.map((user) => (
              <article
                key={user.id}
                className="space-y-4 rounded-lg border border-border p-4"
              >
                <div className="space-y-1">
                  <h2 className="font-semibold">{user.fullName}</h2>
                  <p className="break-all text-sm text-muted">{user.email}</p>
                </div>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                  <dt className="font-medium">Phone</dt>
                  <dd>{user.phone}</dd>
                  <dt className="font-medium">Registered</dt>
                  <dd>
                    <time dateTime={user.createdAt}>
                      {relativeDate(user.createdAt)}
                    </time>
                  </dd>
                  <dt className="font-medium">Action</dt>
                  <dd>
                    {user.role === null
                      ? "Assign access"
                      : "Change or revoke role"}
                  </dd>
                </dl>
                <p className="text-sm font-medium">Role</p>
                {renderRoleControls(user)}
              </article>
            ))}
            {isLoading && users.length === 0 && (
              <p className="rounded-lg border border-border p-4 text-sm text-muted">
                Loading users...
              </p>
            )}
          </div>
        </>
      )}

      <RoleChangeDialog
        change={dialogChange}
        pending={assignRoleMutation.isPending}
        onCancel={() => {
          if (!assignRoleMutation.isPending) {
            setDialogChange(null);
          }
        }}
        onConfirm={() => {
          if (dialogChange) {
            updateRole(dialogChange, true);
          }
        }}
      />
    </div>
  );
}
