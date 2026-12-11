"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { useSaveCategory } from "@/api/hooks/category/hooks";
import type { Category } from "@/api/hooks/category/schema";
import { errorMessage } from "@/api/axiosinstance/axiosinstance";
import { categorySchema, type CategoryValues } from "../zod/category.schema";
import { Field } from "@/components/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { routes } from "@/navigation/route";
export function CategoryForm({ record }: { record?: Category }) {
  const router = useRouter();
  const save = useSaveCategory(record?._id);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: record?.name ?? "",
      description: record?.description ?? "",
      status: record?.status ?? "active",
      ...record,
    },
  });
  async function submit(values: CategoryValues) {
    try {
      await save.mutateAsync(values);
      toast.success("Category saved");
      router.push(routes.category.list);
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
        <h2 className="text-lg font-semibold">Category details</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {record
            ? "Update existing details and availability."
            : "Add a new category to your catalog."}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <Input id="name" {...register("name")} />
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
          <Link href={routes.category.list}>Cancel</Link>
        </Button>
        <Button disabled={save.isPending} type="submit">
          {save.isPending
            ? "Saving…"
            : record
              ? "Save changes"
              : "Create category"}
        </Button>
      </div>
    </form>
  );
}
