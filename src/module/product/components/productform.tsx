"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { useSaveProduct } from "@/api/hooks/product/hooks";
import type { Product } from "@/api/hooks/product/schema";
import { errorMessage } from "@/api/axiosinstance/axiosinstance";
import { productSchema, type ProductValues } from "../zod/product.schema";
import { Field } from "@/components/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { routes } from "@/navigation/route";
export function ProductForm({ record }: { record?: Product }) {
  const router = useRouter();
  const save = useSaveProduct(record?._id);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: record?.name ?? "",
      description: record?.description ?? "",
      status: record?.status ?? "active",
      sku: "",
      brand: "",
      costPrice: 0,
      sellingPrice: 0,
      unit: "pcs",
      ...record,
    },
  });
  async function submit(values: ProductValues) {
    try {
      await save.mutateAsync(values);
      toast.success("Product saved");
      router.push(routes.product.list);
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }
  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-6 rounded-xl border bg-card p-6 md:p-8"
      noValidate
    >
      <div>
        <h2 className="text-lg font-semibold">Product details</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {record
            ? "Update existing details and availability."
            : "Add a new product to your catalog."}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <Input id="name" {...register("name")} />
        </Field>
        <Field label="SKU" error={errors.sku?.message}>
          <Input id="sku" {...register("sku")} />
        </Field>
        <Field label="Brand" error={errors.brand?.message}>
          <Input id="brand" {...register("brand")} />
        </Field>
        <Field label="Cost price" error={errors.costPrice?.message}>
          <Input
            id="cost-price"
            type="number"
            step="0.01"
            min="0"
            {...register("costPrice", { valueAsNumber: true })}
          />
        </Field>
        <Field label="Selling price" error={errors.sellingPrice?.message}>
          <Input
            id="selling-price"
            type="number"
            step="0.01"
            min="0"
            {...register("sellingPrice", { valueAsNumber: true })}
          />
        </Field>
        <Field label="Unit" error={errors.unit?.message}>
          <Input id="unit" {...register("unit")} />
        </Field>
        {record && (
          <Field label="Status" error={errors.status?.message}>
            <select
              id="status"
              className="native-select"
              {...register("status")}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </Field>
        )}
      </div>
      <Field label="Description" error={errors.description?.message}>
        <Textarea id="description" rows={5} {...register("description")} />
      </Field>
      <div className="flex justify-end gap-3 border-t pt-6">
        <Button variant="outline" asChild>
          <Link href={routes.product.list}>Cancel</Link>
        </Button>
        <Button disabled={save.isPending} type="submit">
          {save.isPending
            ? "Saving…"
            : record
              ? "Save changes"
              : "Create product"}
        </Button>
      </div>
    </form>
  );
}
