"use client";
import { useState } from "react";
export function useTableFilter() {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    search: "",
    status: "",
  });
  const update = (patch: Partial<typeof filters>) =>
    setFilters((old) => ({ ...old, ...patch, page: patch.page ?? 1 }));
  return { filters, update };
}
