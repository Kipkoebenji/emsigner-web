import type { UserRole } from "@/features/auth";

export type UsersStatus = "pending" | "assigned" | "all";

export type UsersParams = {
  status: UsersStatus;
  search?: string;
  page: number;
  pageSize: number;
};

export type ManagedUser = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole | null;
  createdAt: string;
};

export type UsersResponse = {
  users: ManagedUser[];
  total: number;
  page: number;
  pageSize: number;
  chairpersonCount: number;
};

export type AssignRoleInput = {
  id: string;
  role: UserRole | null;
};

export type AssignRoleResponse = {
  user: ManagedUser;
};
