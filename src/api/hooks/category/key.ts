import type { ListParams } from "@/api/hooks/auth/schema";
export const categoryKeys = {
  all: ["categories"] as const,
  list: (params: ListParams) => ["categories", "list", params] as const,
  detail: (id: string) => ["categories", "detail", id] as const,
};
