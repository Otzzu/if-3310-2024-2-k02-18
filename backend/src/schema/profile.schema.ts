import { createSelectSchema } from "drizzle-zod";
import { z } from "zod";
import { feed, users } from "../db/schema.js";

export const ParamsProfileSchema = z.object({
  user_id: z
    .string()
    .min(1)
    .openapi({
      param: {
        name: "user_id",
        in: "path",
        schema: {
          type: "number",
        },
      },
      example: "1",
    }),
});

export const UpdateProfileReqSchema = z
  .object({
    username: z.string(),
    name: z.string(),
    profile_photo: z.union([z.instanceof(File), z.string()]).openapi({
      anyOf: [
        {
          type: "string",
          format: "binary",
        },
        {
          type: "string",
        },
      ],
    }),
    work_history: z.string(),
    skills: z.string(),
    // description: z.string(),
    // email: z.string(),
  })
  .openapi("UpdateProfileBodyReq");

const SelectUsersSchemaZod = createSelectSchema(users).omit({
  passwordHash: true,
});
type SelectUsersSchemaZod = z.infer<typeof SelectUsersSchemaZod>;

export const UpdateProfileResSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: SelectUsersSchemaZod,
  })
  .openapi("UpdateProfileBodyRes");

export const GetProfileResSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: z.object({
      id: z.number(),
      username: z.string().optional(),
      // email: z.string().optional(),
      fullName: z.string().nullable().optional(),
      work_history: z.string().nullable().optional(),
      skills: z.string().nullable().optional(),
      profile_photo: z.string().optional(),
      connection_count: z.number(),
      relevant_posts: z.array(createSelectSchema(feed)),
      // createdAt: z.string(),
      // updatedAt: z.string(),}),
    }),
  })
  .openapi("GetProfileBodyRes");
