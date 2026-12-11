import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "@/api/axiosinstance/axiosinstance";
import { endpoints } from "@/api/endpoint";
import { authKeys } from "./key";
import type { ApiResponse, LoginInput, Profile } from "./schema";
export function useProfile(enabled = true) {
  return useQuery({
    queryKey: authKeys.profile,
    enabled,
    queryFn: async () =>
      (await api.get<ApiResponse<Profile>>(endpoints.auth.profile)).data.data,
    retry: false,
    staleTime: 60000,
  });
}
export function useLogin() {
  return useMutation({
    mutationFn: async (input: LoginInput) =>
      (await api.post(endpoints.auth.login, input)).data,
  });
}
export function useLogout() {
  return useMutation({
    mutationFn: async () => {
      await api.post(endpoints.auth.logout);
    },
  });
}
