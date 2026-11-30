"use client";

import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api";
import { authKeys } from "../keys";
import type { ApiError, User } from "../types";

export function useSession() {
  return useQuery<User, ApiError>({
    queryKey: authKeys.me(),
    queryFn: getMe,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}
