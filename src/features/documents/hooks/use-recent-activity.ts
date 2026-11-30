"use client";

import { useQuery } from "@tanstack/react-query";
import { getRecentActivity } from "../api";
import { documentsKeys } from "../keys";
import type { ActivityItem } from "../types";

export function useRecentActivity() {
  return useQuery<ActivityItem[], Error>({
    queryKey: documentsKeys.activity(),
    queryFn: getRecentActivity,
  });
}
