"use client";

import { can, type Permission } from "../permissions";
import { useRole } from "./use-role";

export function useCan(permission: Permission): boolean {
  return can(useRole(), permission);
}
