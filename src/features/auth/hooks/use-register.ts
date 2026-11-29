import { useMutation } from "@tanstack/react-query";
import type { ApiError, RegisterRequest, AuthResponse } from "../types";
import { registerUser } from "../api";

export function useRegister() {
  return useMutation<AuthResponse, ApiError, RegisterRequest>({
    mutationFn: registerUser,
  });
}
