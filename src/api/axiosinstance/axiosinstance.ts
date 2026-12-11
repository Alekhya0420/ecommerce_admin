import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { endpoints } from "@/api/endpoint";
export const SESSION_EXPIRED = "admin:session-expired";
export const api = axios.create({
  baseURL: "/api/backend",
  timeout: 20000,
  withCredentials: true,
});
let refreshPromise: Promise<unknown> | null = null;
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (
      error.response?.status === 403 &&
      error.config?.url !== endpoints.auth.login
    ) {
      if (typeof window !== "undefined")
        window.dispatchEvent(new Event(SESSION_EXPIRED));
      return Promise.reject(error);
    }
    const config = error.config as
      (InternalAxiosRequestConfig & { retried?: boolean }) | undefined;
    if (
      error.response?.status !== 401 ||
      !config ||
      config.url === endpoints.auth.login ||
      config.url === endpoints.auth.refresh
    )
      return Promise.reject(error);
    if (config.retried) {
      if (typeof window !== "undefined")
        window.dispatchEvent(new Event(SESSION_EXPIRED));
      return Promise.reject(error);
    }
    config.retried = true;
    try {
      if (!refreshPromise)
        refreshPromise = api.post(endpoints.auth.refresh).finally(() => {
          refreshPromise = null;
        });
      await refreshPromise;
      return api(config);
    } catch (refreshError) {
      if (typeof window !== "undefined")
        window.dispatchEvent(new Event(SESSION_EXPIRED));
      return Promise.reject(refreshError);
    }
  },
);
export function errorMessage(error: unknown): string {
  if (axios.isAxiosError(error))
    return error.response?.data?.message ?? "Request failed. Please try again.";
  return error instanceof Error ? error.message : "Something went wrong.";
}
