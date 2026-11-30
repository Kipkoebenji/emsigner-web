import type { UserRole } from "./types";

export type Permission =
  | "documents:view"
  | "documents:upload"
  | "documents:sign"
  | "documents:download"
  | "users:manage";

// Frontend gating is UX only; the backend must enforce access independently.
export const PERMISSIONS: Record<UserRole, Permission[]> = {
  CHAIRPERSON: [
    "documents:view",
    "documents:upload",
    "documents:sign",
    "documents:download",
    "users:manage",
  ],
  MEMBER: ["documents:view", "documents:sign"],
  SECRETARY: ["documents:view", "documents:download"],
};

export function can(
  role: UserRole | null,
  permission: Permission,
): boolean {
  return role !== null && PERMISSIONS[role].includes(permission);
}
