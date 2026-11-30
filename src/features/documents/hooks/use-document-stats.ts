"use client";

import { useQuery } from "@tanstack/react-query";
import { getDocumentStats } from "../api";
import { documentsKeys } from "../keys";
import type { DocumentStats } from "../types";

export function useDocumentStats() {
  return useQuery<DocumentStats, Error>({
    queryKey: documentsKeys.stats(),
    queryFn: getDocumentStats,
  });
}
