export const routes = {
  login: "/main/auth/login",
  dashboard: "/main/dashboard",
  category: {
    list: "/main/dashboard/categories",
    add: "/main/dashboard/categories/add",
    edit: (id: string) => `/main/dashboard/categories/${id}/edit`,
  },
  product: {
    list: "/main/dashboard/products",
    add: "/main/dashboard/products/add",
    edit: (id: string) => `/main/dashboard/products/${id}/edit`,
  },
} as const;
