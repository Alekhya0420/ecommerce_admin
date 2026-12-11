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
import type { Category, CategoryInput } from "./schema";
import { categoryKeys as keys } from "./key";
export function useCategoryList(params: ListParams) {
  return useQuery({
    queryKey: keys.list(params),
    queryFn: async () =>
      (await api.get<ListResponse<Category>>(endpoints.category, { params }))
        .data,
    placeholderData: keepPreviousData,
  });
}
export function useCategory(id: string) {
  return useQuery({
    queryKey: keys.detail(id),
    queryFn: async () =>
      (await api.get<ApiResponse<Category>>(`${endpoints.category}/${id}`)).data
        .data,
    enabled: Boolean(id),
  });
}
export function useSaveCategory(id?: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (input: CategoryInput) => {
      const { status, ...fields } = input;
      return id
        ? (
            await api.patch(`${endpoints.category}/${id}`, {
              ...fields,
              status,
            })
          ).data
        : (await api.post(endpoints.category, fields)).data;
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: keys.all });
    },
  });
}
export function useDeleteCategory() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`${endpoints.category}/${id}`);
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: keys.all });
    },
  });
}
export function useBulkDeleteCategory() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (ids: string[]) => {
      await api.delete(`${endpoints.category}/bulk`, { data: { ids } });
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: keys.all });
    },
  });
}
