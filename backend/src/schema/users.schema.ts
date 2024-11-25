import { createInsertSchema } from "drizzle-zod";
import { users } from "../db/schema.js";
import { z } from "zod";

const UserZodSchema = createInsertSchema(users);
export type UserInsertSchema = Omit<
  z.infer<typeof UserZodSchema>,
  | "id"
  | "createdAt"
  | "updatedAt"
  | "profilePhotoPath"
  | "skills"
  | "workHistory"
>;

export type UserUpdateSchema = Omit<
  z.infer<typeof UserZodSchema>,
  "id" | "createdAt" | "updatedAt" | "email" | "passwordHash"
>;

export const GetUsersParamsSchema = z.object({
  query: z
    .string()
    .optional()
    .openapi({
      param: {
        name: "query",
        in: "query",
      },
      example: "otzzu",
    }),
});


export const GetConnectionParamsSchema = z.object({
  user_id: z.string().openapi({
    param: {
      name: "query",
      in: "path",
    },
    example: "1",
  }),
});