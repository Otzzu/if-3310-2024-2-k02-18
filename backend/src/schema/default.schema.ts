import { z } from "zod";

export const ErrResSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  error: z
    .object({
      fieldErrors: z.record(z.string()).optional(),
    })
    .optional(),
}).openapi("ErrBodyRes");
