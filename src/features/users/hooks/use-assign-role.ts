"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { assignRole, type ApiError } from "../api";
import { usersKeys } from "../keys";
import type { AssignRoleInput, AssignRoleResponse } from "../types";

export function useAssignRole() {
  const queryClient = useQueryClient();

  return useMutation<AssignRoleResponse, ApiError, AssignRoleInput>({
    mutationFn: assignRole,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: usersKeys.all });
    },
  });
}
