import axios from "axios";
import type { ApiError } from "@/features/auth";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      return Promise.reject(error);
    }

    const responseData: unknown = error.response?.data;
    const data =
      typeof responseData === "object" && responseData !== null
        ? (responseData as Record<string, unknown>)
        : undefined;
    const errorMessage =
      typeof data?.message === "string" ? data.message : undefined;
    const rawFieldErrors = data?.fieldErrors;
    const fieldErrors =
      typeof rawFieldErrors === "object" && rawFieldErrors !== null
        ? Object.fromEntries(
            Object.entries(rawFieldErrors).filter(
              ([, value]) => typeof value === "string",
            ),
          )
        : undefined;

    let message = errorMessage;
    if (
      !message &&
      (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT")
    ) {
      message = "The request timed out. Please try again.";
    } else if (!message && !error.response) {
      message =
        "Unable to connect. Check your internet connection and try again.";
    } else if (!message) {
      message = "Something went wrong. Please try again.";
    }

    if (
      error.response?.status === 401 &&
      typeof window !== "undefined" &&
      window.location.pathname !== "/login" &&
      window.location.pathname !== "/register"
    ) {
      window.location.assign("/login");
    }

    const apiError: ApiError = {
      message,
      ...(fieldErrors ? { fieldErrors } : {}),
    };

    return Promise.reject(apiError);
  },
);

export default api;