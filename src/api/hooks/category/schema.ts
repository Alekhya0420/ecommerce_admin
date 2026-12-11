export interface Category {
  _id: string;
  name: string;
  description?: string;
  status: "active" | "inactive";
  createdAt?: string;
}
export interface CategoryInput {
  name: string;
  description: string;
  status?: "active" | "inactive";
}
