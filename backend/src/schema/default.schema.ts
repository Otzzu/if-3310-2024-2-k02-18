import { z } from "zod";

export const ErrResSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  error: z
    .object({
      fieldsError: z.record(z.string()).optional(),
    })
    .optional(),
});