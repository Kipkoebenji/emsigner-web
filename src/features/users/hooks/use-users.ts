"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getUsers, type ApiError } from "../api";
import { usersKeys } from "../keys";
import type { UsersParams, UsersResponse } from "../types";

export function useUsers(params: UsersParams) {
  return useQuery<UsersResponse, ApiError>({
    queryKey: usersKeys.list(params),
    queryFn: () => getUsers(params),
    placeholderData: keepPreviousData,
  });
}
