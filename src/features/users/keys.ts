import type { UsersParams } from "./types";

export const usersKeys = {
  all: ["users"] as const,
  list: (params: UsersParams) => [...usersKeys.all, "list", params] as const,
  pendingCount: () => [...usersKeys.all, "pending-count"] as const,
};
