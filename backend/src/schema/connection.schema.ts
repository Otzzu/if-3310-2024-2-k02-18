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

export const InsertConnReqSchemaZod = createInsertSchema(connectionRequest).omit({
  createdAt: true,
});

export type InsertConnReqSchema = z.infer<typeof InsertConnReqSchemaZod>;
