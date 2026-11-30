"use client";

import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { can, type Permission, useRole } from "@/features/auth";

type RequirePermissionProps = {
  children: ReactNode;
  permission: Permission;
};

export function RequirePermission({
  children,
  permission,
}: RequirePermissionProps) {
  const role = useRole();

  if (can(role, permission)) {
    return <>{children}</>;
  }

  return (
    <section className="mx-auto flex min-h-[50vh] w-full max-w-2xl items-center justify-center">
      <Card className="w-full space-y-4 p-6 sm:p-8">
        <p className="text-sm font-semibold">403</p>
        <h1 className="text-2xl font-semibold tracking-tight">
          You don&apos;t have access to this page
        </h1>
        <ButtonLink href="/dashboard" variant="secondary" className="w-fit">
          Back to dashboard
        </ButtonLink>
      </Card>
    </section>
  );
}
