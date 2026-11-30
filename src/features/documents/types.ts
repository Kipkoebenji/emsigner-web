export type DocumentStatus = "PENDING" | "SIGNED" | "COMPLETED";

export type DocumentSigner = {
  id: string;
  fullName: string;
  signed: boolean;
  signedAt?: string;
};

export type Document = {
  id: string;
  title: string;
  status: DocumentStatus;
  createdAt: string;
  updatedAt: string;
  createdBy: {
    id: string;
    fullName: string;
  };
  signers: DocumentSigner[];
};

export type ActivityItem = {
  id: string;
  message: string;
  createdAt: string;
};

export type DocumentFilters = {
  status?: DocumentStatus;
  search?: string;
  awaitingMe?: boolean;
  page?: number;
  pageSize?: number;
};

export type DocumentsResponse = {
  documents: Document[];
  total: number;
  page: number;
  pageSize: number;
};

export type DocumentStats = {
  pending: number;
  signed: number;
  completed: number;
  completedThisWeek: number;
  totalCompleted: number;
};
