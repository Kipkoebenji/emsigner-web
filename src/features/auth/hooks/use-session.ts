"use client";

import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api";
import { authKeys } from "../keys";
import type { ApiError, User } from "../types";

type UseSessionOptions = {
  refetchInterval?: number;
};

export function useSession(options: UseSessionOptions = {}) {
  return useQuery<User, ApiError>({
    queryKey: authKeys.me(),
    queryFn: getMe,
    retry: false,
    staleTime: 5 * 60 * 1000,
    refetchInterval: options.refetchInterval,
  });
}
