"use client";

import { useQuery } from "@tanstack/react-query";
import { getUsers, type ApiError } from "../api";
import { usersKeys } from "../keys";

export function usePendingUsersCount() {
  return useQuery<number, ApiError>({
    queryKey: usersKeys.pendingCount(),
    queryFn: async () => {
      const response = await getUsers({
        status: "pending",
        page: 1,
        pageSize: 1,
      });
      return response.total;
    },
  });
}
