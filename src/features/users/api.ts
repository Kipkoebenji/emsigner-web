import type { ApiError } from "@/features/auth";
import api from "@/service/api";
import type {
  AssignRoleInput,
  AssignRoleResponse,
  UsersParams,
  UsersResponse,
} from "./types";

export async function getUsers(params: UsersParams): Promise<UsersResponse> {
  const { data } = await api.get<UsersResponse>("/api/users", { params });
  return data;
}

export async function assignRole(
  input: AssignRoleInput,
): Promise<AssignRoleResponse> {
  const { id, role } = input;
  const { data } = await api.patch<AssignRoleResponse>(
    `/api/users/${encodeURIComponent(id)}/role`,
    { role },
  );
  return data;
}

export type { ApiError };
