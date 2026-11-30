import type { UserRole } from "@/features/auth";

const ROLE_LABELS: Record<UserRole, string> = {
  CHAIRPERSON: "Chairperson",
  MEMBER: "Member",
  SECRETARY: "Secretary",
};

type RoleBadgeProps = {
  role: UserRole | null;
};

export function RoleBadge({ role }: RoleBadgeProps) {
  if (role === null) {
    return (
      <span className="inline-flex min-h-7 items-center rounded-full border border-border px-2.5 text-xs font-medium text-foreground">
        Pending
      </span>
    );
  }

  return (
    <span className="inline-flex min-h-7 items-center rounded-full border border-foreground bg-foreground px-2.5 text-xs font-medium text-background">
      {ROLE_LABELS[role]}
    </span>
  );
}
