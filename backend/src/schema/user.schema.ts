import { createInsertSchema } from "drizzle-zod";
import { users, usersData } from "../db/schema.js";
import { z } from "zod";

const UserZodSchema = createInsertSchema(users);
const UserDataZodSchema = createInsertSchema(usersData);
export type UserInsertSchema = Omit<z.infer<typeof UserZodSchema & typeof UserDataZodSchema>, "id" | "createdAt" | "userId" | "updatedAt">;
