import { z } from "zod";
export const productSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(150),
  description: z.string().max(10000),
  status: z.enum(["active", "inactive"]),
  sku: z.string().trim().min(1, "SKU is required").max(100),
  brand: z.string().trim().max(150),
  costPrice: z.number().min(0, "Cost must be zero or greater"),
  sellingPrice: z.number().min(0, "Price must be zero or greater"),
  unit: z.string().trim().min(1, "Unit is required").max(30),
});
export type ProductValues = z.infer<typeof productSchema>;
