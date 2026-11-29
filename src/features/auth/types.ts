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
  message?: string;
  fieldErrors?: Record<string, string>;
};

export type ApiError = {
  message: string;
  fieldErrors?: Record<string, string>;
};
