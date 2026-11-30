"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { FullPageSkeleton } from "@/components/layout/FullPageSkeleton";
import { useSession, type User, type UserRole } from "@/features/auth";

type AppLayoutProps = {
  children: ReactNode;
};

function hasAssignedRole(
  user: User,
): user is User & { role: UserRole } {
  return user.role !== null;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const router = useRouter();
  const { data: user, isError, isPending } = useSession();

  useEffect(() => {
    if (isPending) {
      return;
    }

    if (isError || !user) {
      router.replace("/login");
    } else if (user.role === null) {
      router.replace("/pending");
    }
  }, [isError, isPending, router, user]);

  if (isPending || isError || !user || !hasAssignedRole(user)) {
    return <FullPageSkeleton />;
  }

  return <AppShell user={user}>{children}</AppShell>;
}
