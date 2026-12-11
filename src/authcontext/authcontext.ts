"use client";
import {
  createContext,
  createElement,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { routes } from "@/navigation/route";
import { useQueryClient } from "@tanstack/react-query";
import { useProfile, useLogout } from "@/api/hooks/auth/hooks";
import { SESSION_EXPIRED } from "@/api/axiosinstance/axiosinstance";
import { authKeys } from "@/api/hooks/auth/key";
import type { Profile } from "@/api/hooks/auth/schema";
interface AuthContextValue {
  user: Profile | null;
  loading: boolean;
  logout: () => Promise<void>;
}
const AuthContext = createContext<AuthContextValue | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const client = useQueryClient();
  const pathname = usePathname();
  const profile = useProfile(pathname !== routes.login);
  const logoutMutation = useLogout();
  useEffect(() => {
    const clear = () => {
      client.removeQueries({
        predicate: (query) => query.queryKey[0] !== "auth",
      });
      client.setQueryData(authKeys.profile, null);
    };
    window.addEventListener(SESSION_EXPIRED, clear);
    return () => window.removeEventListener(SESSION_EXPIRED, clear);
  }, [client]);
  async function logout() {
    await logoutMutation.mutateAsync();
    client.removeQueries({
      predicate: (query) => query.queryKey[0] !== "auth",
    });
    client.setQueryData(authKeys.profile, null);
  }
  return createElement(
    AuthContext.Provider,
    {
      value: {
        user: profile.data?.role === "admin" ? profile.data : null,
        loading: profile.isPending,
        logout,
      },
    },
    children,
  );
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth requires AuthProvider");
  return context;
}
