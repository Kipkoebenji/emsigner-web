"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authKeys } from "../keys";
import { loginUser } from "../api";
import type { ApiError, AuthResponse, LoginRequest } from "../types";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation<AuthResponse, ApiError, LoginRequest>({
    mutationFn: loginUser,
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.me(), data.user);
    },
  });
}
