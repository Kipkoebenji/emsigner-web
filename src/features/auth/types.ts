import { AxiosError } from "axios";

export type RegisterFormData = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
};

export type RegisterRequest = {
  fullName: string;
  email: string;
  password: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type AuthResponse = {
  user: RegisteredUser;
  accessToken: string;
};

export type RegisteredUser = {
  id: string;
  fullName: string;
  email: string;
  role: string | null;
};

export type ErrorResponse = {
  message: string;
};

export type ApiError = AxiosError<ErrorResponse>;

export type FormErrors = Partial<Record<keyof RegisterFormData, string>>;
