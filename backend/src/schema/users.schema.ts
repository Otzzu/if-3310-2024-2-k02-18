import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { users } from "../db/schema.js";
import { z } from "zod";

const UserZodSchema = createInsertSchema(users);
const SelfSchema = createSelectSchema(users).omit({
  createdAt: true,
  updatedAt: true,
  passwordHash: true,
  skills: true,
  workHistory: true,
});

export const SelfResSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: SelfSchema,
  })
  .openapi("SelfBodyRes");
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

export const GetUsersSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: z.array(
      z.object({
        id: z.number(),
        username: z.string(),
        email: z.string(),
        fullName: z.string().nullable(),
        profilePhotoPath: z.string(),
      })
    ),
  })
  .openapi("GetUsersBodyRes");

export const GetUsersParamsSchema = z.object({
  query: z
    .string()
    .optional()
    .openapi({
      param: {
        name: "query",
        in: "query",
        required: false,
      },
      example: "otzzu",
    }),
});

export const GetConnectionParamsSchema = z.object({
  user_id: z.string().openapi({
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

export const GetUserConnResSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: z.object({
      user_connection: z.array(
        z.object({
          id: z.number(),
          username: z.string(),
          email: z.string().email(),
          fullName: z.string().nullable(),
          profilePhotoPath: z.string(),
          fromId: z.number(),
          toId: z.number(),
          connCreatedAt: z.string(),
        })
      ),
      id: z.number(),
      fullName: z.string().nullable(),
      profilePhotoPath: z.string(),
      username: z.string(),
      email: z.string().email(),
    }),
  })
  .openapi("GetUserConnBodyRes");

export const GetUserConnReqResSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: z.object({
      connection_req: z.array(
        z.object({
          id: z.number(),
          username: z.string(),
          email: z.string(),
          fullName: z.string().nullable(),
          profilePhotoPath: z.string(),
          connReqCreatedAt: z.string(),
        })
      ),
      id: z.number(),
      username: z.string(),
      email: z.string(),
      fullName: z.string().nullable(),
      profilePhotoPath: z.string(),
    }),
  })
  .openapi("GetUserConnReqBodyRes");
