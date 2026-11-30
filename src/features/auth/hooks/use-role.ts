"use client";

import { useSession } from "./use-session";
import type { UserRole } from "../types";

export function useRole(): UserRole | null {
  const { data: user } = useSession();
  return user?.role ?? null;
}
