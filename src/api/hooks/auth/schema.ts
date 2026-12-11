export interface Profile {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
}
export interface LoginInput {
  email: string;
  password: string;
}
export interface ApiResponse<T> {
  data: T;
  message: string;
}
export interface ListParams {
  page: number;
  limit: number;
  search: string;
  status: string;
}
export interface ListResponse<T> extends ApiResponse<T[]> {
  page: number;
  limit: number;
  totalData: number;
  totalPages: number;
}
