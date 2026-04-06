import { z } from "zod";

export const recordSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(["income", "expense"]),
  category: z.string(),
  date: z.string(),
  notes: z.string().optional()
});