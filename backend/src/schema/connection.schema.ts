import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { connectionRequest } from "../db/schema.js";

export const ReqConnReqSchema = z.object({
  conn_user_id: z.number(),
});

export const DeleteConnReqSchema = z.object({
  from_id: z.number(),
  to_id: z.number(),
});

export const ReqConnResSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  body: z.object({
    fromId: z.number(),
    toId: z.number(),
    createdAt: z.string(),
  }),
});

export const DeleteConnResSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  body: z.boolean(),
});

export const CheckConnResSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  body: z.string(),
});

export const AccRejReqConnResSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  body: z.boolean(),
});

export const AcceptConnReqSchema = z.object({
  from_id: z.number(),
});

export const InsertConnReqSchemaZod = createInsertSchema(
  connectionRequest
).omit({
  createdAt: true,
});

export type InsertConnReqSchema = z.infer<typeof InsertConnReqSchemaZod>;
