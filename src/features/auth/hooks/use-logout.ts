"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logoutUser } from "../api";
import type { ApiError } from "../types";

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, void>({
    mutationFn: logoutUser,
    onSettled: () => {
      queryClient.clear();
    },
  });
}
