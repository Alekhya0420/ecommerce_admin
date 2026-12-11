import { z } from "zod";
export const categorySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(150),
  description: z.string().max(10000),
  status: z.enum(["active", "inactive"]),
});
export type CategoryValues = z.infer<typeof categorySchema>;
