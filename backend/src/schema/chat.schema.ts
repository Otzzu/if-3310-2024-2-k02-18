import { createInsertSchema } from "drizzle-zod";
import { chat } from "../db/schema.js";
import { z } from "zod";

export interface Message {
  message: string;
  fromId: number;
  toId: number;
  fromName?: string;
}

const ChatInsertSchemaZod = createInsertSchema(chat).omit({
  id: true,
  timestamp: true,
});

export type ChatInsertSchema = z.infer<typeof ChatInsertSchemaZod>;

export const GetChatHistoryParamsSchema = z
  .object({
    to_id: z
      .string()
      .min(1)
      .openapi({
        param: {
          name: "to_id",
          in: "path",
          schema: {
            type: "number",
          },
        },
        example: "1",
      }),
  })
  .openapi("ChatHistoryParamReq");

export const GetChatHistoryResSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: z.array(
      z.object({
        fromId: z.number(),
        toId: z.number(),
        message: z.string(),
        timestamp: z.string(),
        id: z.number(),
      })
    ),
  })
  .openapi("ChatHistoryBodyRes");

export const GetListChatResSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: z.array(
      z.object({
        user_data: z.object({
          id: z.number(),
          username: z.string(),
          fullName: z.string().nullable(),
          profilePhotoPath: z.string().nullable(),
        }),
        message: z.string(),
        fromId: z.number(),
        toId: z.number(),
        timestamp: z.string(),
        id: z.number(),
      })
    ),
  })
  .openapi("ListChatBodyRes");

// export const GetChatHistoryQueriesSchema = z
//   .object({
//     limit: z
//       .string()
//       .min(1)
//       .openapi({
//         param: {
//           name: "limit",
//           in: "query",
//           schema: {
//             type: "number",
//           },
//         },
//         example: "10",
//       }),
//     cursor: z
//       .string()
//       .optional()
//       .openapi({
//         param: {
//           name: "cursor",
//           in: "query",
//           required: false,
//           schema: {
//             type: "string",
//           },
//         },
//         example: "2024-11-28T10:30:00Z",
//       }),
//   })
//   .openapi("ChatHistoryParams");
