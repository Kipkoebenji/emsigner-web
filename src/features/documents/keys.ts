import type { DocumentFilters } from "./types";

export const documentsKeys = {
  all: ["documents"] as const,
  list: (filters: DocumentFilters) =>
    [...documentsKeys.all, "list", filters] as const,
  stats: () => [...documentsKeys.all, "stats"] as const,
  activity: () => [...documentsKeys.all, "activity"] as const,
};
