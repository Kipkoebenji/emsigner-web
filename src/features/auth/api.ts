import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  RegisteredUser,
} from "@/features/auth/types";
import api from "@/service/api";

export async function registerUser(
  request: RegisterRequest,
): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/api/auth/register", request);
  return data;
}

export async function loginUser(
  request: LoginRequest,
): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/api/auth/login", request);
  return data;
}

export async function getMe(): Promise<RegisteredUser> {
  const { data } = await api.get<{ user: RegisteredUser }>("/api/auth/me");
  return data.user;
}

export async function logoutUser(): Promise<void> {
  await api.post("/api/auth/logout");
}
