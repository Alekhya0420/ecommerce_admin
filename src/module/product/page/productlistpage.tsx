"use client";
import { useState } from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  useProductList,
  useDeleteProduct,
  useBulkDeleteProduct,
} from "@/api/hooks/product/hooks";
import type { Product } from "@/api/hooks/product/schema";
import { useTableFilter } from "@/commonhook/usetablefilter";
import { errorMessage } from "@/api/axiosinstance/axiosinstance";
import { routes } from "@/navigation/route";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeading } from "@/components/page-heading";
import { DataTable } from "@/components/data-table";
import { DeleteDialog } from "@/components/delete-dialog";
export default function ProductListPage() {
  const { filters, update } = useTableFilter();
  const query = useProductList(filters);
  const remove = useDeleteProduct();
  const bulk = useBulkDeleteProduct();
  const [deleting, setDeleting] = useState<string[]>([]);
  const columns: ColumnDef<Product>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <Link
          className="font-medium hover:underline"
          href={routes.product.edit(row.original._id)}
        >
          {row.original.name}
        </Link>
      ),
    },
    { accessorKey: "sku", header: "SKU" },
    {
      accessorKey: "sellingPrice",
      header: "Selling price",
      cell: ({ row }) =>
        new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
        }).format(row.original.sellingPrice),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <Badge
          variant={row.original.status === "active" ? "default" : "secondary"}
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" asChild>
            <Link
              aria-label={`Edit ${row.original.name}`}
              href={routes.product.edit(row.original._id)}
            >
              <Pencil className="size-4" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Delete ${row.original.name}`}
            onClick={() => setDeleting([row.original._id])}
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];
  async function confirmDelete() {
    try {
      if (deleting.length === 1) await remove.mutateAsync(deleting[0]);
      else await bulk.mutateAsync(deleting);
      setDeleting([]);
      if (query.data?.data.length === deleting.length && filters.page > 1)
        update({ page: filters.page - 1 });
      toast.success("Deleted successfully");
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }
  return (
    <>
      <PageHeading
        title="Products"
        description="Manage your products and keep your catalog organized."
      >
        <Button asChild>
          <Link href={routes.product.add}>
            <Plus className="size-4" />
            Add product
          </Link>
        </Button>
      </PageHeading>
      <DataTable
        columns={columns}
        query={query}
        filters={filters}
        update={update}
        onBulkDelete={setDeleting}
      />
      <DeleteDialog
        open={deleting.length > 0}
        count={deleting.length}
        pending={remove.isPending || bulk.isPending}
        onClose={() => setDeleting([])}
        onConfirm={confirmDelete}
      />
    </>
  );
}
