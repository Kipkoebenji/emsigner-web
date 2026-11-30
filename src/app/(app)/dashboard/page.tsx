"use client";

import { useEffect, type ComponentType } from "react";
import { useRouter } from "next/navigation";
import { FullPageSkeleton } from "@/components/layout/FullPageSkeleton";
import { useSession, type UserRole } from "@/features/auth";
import {
  ChairpersonDashboard,
  MemberDashboard,
  SecretaryDashboard,
} from "@/features/dashboard";

const DASHBOARDS: Record<UserRole, ComponentType> = {
  CHAIRPERSON: ChairpersonDashboard,
  MEMBER: MemberDashboard,
  SECRETARY: SecretaryDashboard,
};

export default function DashboardPage() {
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

  if (isPending || isError || !user || user.role === null) {
    return <FullPageSkeleton />;
  }

  const DashboardView = DASHBOARDS[user.role];
  return <DashboardView />;
}
