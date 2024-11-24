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
