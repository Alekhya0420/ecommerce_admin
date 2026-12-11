export interface Product {
  _id: string;
  name: string;
  description?: string;
  status: "active" | "inactive";
  createdAt?: string;
  sku: string;
  brand?: string;
  costPrice: number;
  sellingPrice: number;
  unit: string;
}
export interface ProductInput {
  name: string;
  description: string;
  status?: "active" | "inactive";
  sku: string;
  brand: string;
  costPrice: number;
  sellingPrice: number;
  unit: string;
}
