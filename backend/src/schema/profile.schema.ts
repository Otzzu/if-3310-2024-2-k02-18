import { z } from "zod";

export const ParamsProfileSchema = z.object({
  user_id: z.string().min(1).openapi({
    param: {
      name: "user_id",
      in: "path",
    },
    example: "123"
  })
})