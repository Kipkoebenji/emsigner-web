import type { AxiosError } from "axios";
import type { RegisterRequest,  ErrorResponse, LoginRequest, AuthResponse} from "@/features/auth/types";
import api from "@/service/api";

export type ApiError = AxiosError<ErrorResponse>;

export async function registerUser(
  request: RegisterRequest,
): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>(
    "/api/auth/register",
    request,
  );

  return data;
}

export async function loginUser(
 request: LoginRequest
): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/api/auth/login", request);

  return data;
}
