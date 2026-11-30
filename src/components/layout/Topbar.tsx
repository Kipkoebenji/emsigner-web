"use client";

import { Menu } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useLogout, type User, type UserRole } from "@/features/auth";

type TopbarProps = {
  user: User & { role: UserRole };
  onMenuClick: () => void;
  mobileNavOpen: boolean;
};

const ROLE_LABELS: Record<UserRole, string> = {
  CHAIRPERSON: "Chairperson",
  MEMBER: "Member",
  SECRETARY: "Secretary",
};

export function Topbar({
  user,
  onMenuClick,
  mobileNavOpen,
}: TopbarProps) {
  const router = useRouter();
  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSettled: () => router.replace("/login"),
    });
  };

  return (
    <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 border-b border-border bg-background px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          className="size-11 shrink-0 p-0 lg:hidden"
          aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileNavOpen}
          aria-controls="mobile-navigation"
          onClick={onMenuClick}
        >
          <Menu aria-hidden="true" className="size-5" />
        </Button>
        <p className="truncate text-sm font-medium sm:text-base">
          {user.fullName}
        </p>
        <span className="shrink-0 rounded-full border border-border px-2.5 py-1 text-xs font-medium">
          {ROLE_LABELS[user.role]}
        </span>
      </div>
      <Button
        type="button"
        variant="secondary"
        className="min-h-10 shrink-0 px-3 sm:px-4"
        loading={logoutMutation.isPending}
        onClick={handleLogout}
      >
        {logoutMutation.isPending ? "Logging out..." : "Log out"}
      </Button>
    </header>
  );
}
