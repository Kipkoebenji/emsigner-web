export type UserRole = "CHAIRPERSON" | "MEMBER" | "SECRETARY";

export type RegisterRequest = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type AuthResponse = {
  user: User;
  accessToken: string;
};

export type User = {
  id: string;
  fullName: string;
  email: string;
  role: UserRole | null;
};

export type RegisteredUser = User;

export type ErrorResponse = {
  message?: string;
  fieldErrors?: Record<string, string>;
};

export type ApiError = {
  message: string;
  fieldErrors?: Record<string, string>;
};
