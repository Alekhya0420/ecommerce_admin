"use client";
import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type RowSelectionState,
} from "@tanstack/react-table";
import type { UseQueryResult } from "@tanstack/react-query";
import type { ListParams, ListResponse } from "@/api/hooks/auth/schema";
import { useTableLoading } from "@/commonhook/tableloading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { QueryState } from "@/components/query-state";
export function DataTable<T extends { _id: string }>({
  columns,
  query,
  filters,
  update,
  onBulkDelete,
}: {
  columns: ColumnDef<T>[];
  query: UseQueryResult<ListResponse<T>, Error>;
  filters: ListParams;
  update: (patch: Partial<ListParams>) => void;
  onBulkDelete: (ids: string[]) => void;
}) {
  const [selection, setSelection] = useState<RowSelectionState>({});
  const { initialLoading, refreshing } = useTableLoading(
    query.isPending,
    query.isFetching,
  );
  const rows = useMemo(() => query.data?.data ?? [], [query.data]);
  const allColumns = useMemo<ColumnDef<T>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <input
            type="checkbox"
            aria-label="Select page"
            checked={table.getIsAllPageRowsSelected()}
            disabled={query.isPlaceholderData}
            onChange={table.getToggleAllPageRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            aria-label={`Select row ${row.index + 1}`}
            checked={row.getIsSelected()}
            disabled={query.isPlaceholderData}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
      },
      ...columns,
    ],
    [columns, query.isPlaceholderData],
  );
  // TanStack Table owns its state; its documented API is not compatible with compiler memoization.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: rows,
    columns: allColumns,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => row._id,
    onRowSelectionChange: setSelection,
    state: { rowSelection: selection },
    manualPagination: true,
  });
  const selected = rows
    .filter((row) => selection[row._id])
    .map((row) => row._id);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Input
          className="w-full sm:max-w-xs"
          aria-label="Search"
          placeholder="Search catalog…"
          value={filters.search}
          onChange={(event) => update({ search: event.target.value })}
        />
        <select
          className="native-select w-auto"
          aria-label="Filter status"
          value={filters.status}
          onChange={(event) => update({ status: event.target.value })}
        >
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        {selected.length > 0 && (
          <Button
            variant="destructive"
            disabled={query.isPlaceholderData}
            onClick={() => onBulkDelete(selected)}
          >
            Delete selected ({selected.length})
          </Button>
        )}
        <span
          role="status"
          className="ml-auto self-center text-sm text-muted-foreground"
        >
          {refreshing ? "Updating…" : `${query.data?.totalData ?? 0} records`}
        </span>
      </div>
      {initialLoading || query.isError ? (
        <QueryState
          pending={initialLoading}
          error={query.error}
          retry={() => query.refetch()}
        />
      ) : (
        <div className="overflow-hidden rounded-xl border bg-card">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((group) => (
                <TableRow key={group.id}>
                  {group.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={allColumns.length}
                    className="h-32 text-center text-muted-foreground"
                  >
                    No records found. Adjust filters or add your first entry.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <label className="flex items-center gap-2 text-muted-foreground">
          Rows per page
          <select
            aria-label="Rows per page"
            className="native-select w-auto"
            value={filters.limit}
            onChange={(event) => update({ limit: Number(event.target.value) })}
          >
            {[10, 25, 50, 100].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <div className="flex items-center gap-3">
          <span>
            Page {filters.page} of {Math.max(query.data?.totalPages ?? 1, 1)}
          </span>
          <Button
            variant="outline"
            disabled={filters.page <= 1 || query.isFetching}
            onClick={() => update({ page: filters.page - 1 })}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            disabled={
              !query.data ||
              filters.page >= query.data.totalPages ||
              query.isFetching
            }
            onClick={() => update({ page: filters.page + 1 })}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
