import type { ListParams } from "@/api/hooks/auth/schema";
export const productKeys = {
  all: ["products"] as const,
  list: (params: ListParams) => ["products", "list", params] as const,
  detail: (id: string) => ["products", "detail", id] as const,
};
