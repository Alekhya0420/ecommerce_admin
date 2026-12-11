export const endpoints = {
  auth: {
    login: "/auth/login",
    profile: "/auth/profile",
    logout: "/auth/logout",
    refresh: "/auth/refresh-token",
  },
  category: "/categories",
  product: "/products",
} as const;
