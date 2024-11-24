import { createSelectSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "../db/schema.js";

export const ParamsProfileSchema = z.object({
  user_id: z.number().openapi({
    param: {
      name: "user_id",
      in: "path",
    },
    example: 1,
  }),
});

export const UpdateProfileReqSchema = z.object({
  name: z.string().optional(),
  profile_photo: z.string().openapi({ format: "binary" }).optional(),
  work_history: z.string().optional(),
  skills: z.string().optional(),
  description: z.string().optional(),
});

const SelectUsersSchemaZod = createSelectSchema(users).omit({
  passwordHash: true,
});
type SelectUsersSchemaZod = z.infer<typeof SelectUsersSchemaZod>;

export const UpdateProfileResSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  body: z.object({
    data: SelectUsersSchemaZod,
  }),
});
