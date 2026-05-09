// TS: Generic API response wrapper — reuse for every endpoint
export type ApiResponse<T> = { data: T; message: string; success: boolean };

export type PaginatedResponse<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
};

export type ApiError = {
  message: string;
  status?: number;
  code?: string;
};
