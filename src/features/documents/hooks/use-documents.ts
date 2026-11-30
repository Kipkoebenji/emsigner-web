"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getDocuments } from "../api";
import { documentsKeys } from "../keys";
import type { DocumentFilters, DocumentsResponse } from "../types";

export function useDocuments(filters: DocumentFilters = {}) {
  return useQuery<DocumentsResponse, Error>({
    queryKey: documentsKeys.list(filters),
    queryFn: () => getDocuments(filters),
    placeholderData: keepPreviousData,
  });
}
