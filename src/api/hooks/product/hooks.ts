import {
  useMutation,
  useQuery,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { api } from "@/api/axiosinstance/axiosinstance";
import { endpoints } from "@/api/endpoint";
import type {
  ApiResponse,
  ListParams,
  ListResponse,
} from "@/api/hooks/auth/schema";
import type { Product, ProductInput } from "./schema";
import { productKeys as keys } from "./key";
export function useProductList(params: ListParams) {
  return useQuery({
    queryKey: keys.list(params),
    queryFn: async () =>
      (await api.get<ListResponse<Product>>(endpoints.product, { params }))
        .data,
    placeholderData: keepPreviousData,
  });
}
export function useProduct(id: string) {
  return useQuery({
    queryKey: keys.detail(id),
    queryFn: async () =>
      (await api.get<ApiResponse<Product>>(`${endpoints.product}/${id}`)).data
        .data,
    enabled: Boolean(id),
  });
}
export function useSaveProduct(id?: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (input: ProductInput) => {
      const { status, ...fields } = input;
      return id
        ? (await api.patch(`${endpoints.product}/${id}`, { ...fields, status }))
            .data
        : (await api.post(endpoints.product, fields)).data;
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: keys.all });
    },
  });
}
export function useDeleteProduct() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`${endpoints.product}/${id}`);
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: keys.all });
    },
  });
}
export function useBulkDeleteProduct() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (ids: string[]) => {
      await api.delete(`${endpoints.product}/bulk`, { data: { ids } });
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: keys.all });
    },
  });
}
