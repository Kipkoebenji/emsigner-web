"use client";

import type { ReactNode } from "react";
import { can, type Permission } from "../permissions";
import { useRole } from "../hooks/use-role";

type CanProps = {
  children: ReactNode;
  fallback?: ReactNode;
} & (
  | { permission: Permission; allowAny?: Permission[] }
  | { permission?: never; allowAny: Permission[] }
);

export function Can({
  permission,
  allowAny,
  fallback = null,
  children,
}: CanProps) {
  const role = useRole();
  const permissions = [
    ...(permission ? [permission] : []),
    ...(allowAny ?? []),
  ];

  return permissions.some((item) => can(role, item)) ? children : fallback;
}
