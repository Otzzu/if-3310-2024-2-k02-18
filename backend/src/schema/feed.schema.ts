import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { number, z } from "zod";
import { feed } from "../db/schema.js";

export const SelectFeedSchemaZod = createSelectSchema(feed);

export const FeedResSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: SelectFeedSchemaZod,
  })
  .openapi("GetFeedBodyRes");

export const FeedReqSchema = z
  .object({
    content: z.string().min(1, "Content is required").max(230),
  })
  .openapi("FeedBodyReq");

export const InsertFeedSchemaZod = createInsertSchema(feed);
export type InsertFeedSchema = Omit<
  z.infer<typeof InsertFeedSchemaZod>,
  "id" | "createdAt" | "updatedAt"
>;

export type UpdateFeedSchema = Omit<
  z.infer<typeof InsertFeedSchemaZod>,
  "id" | "createdAt" | "updatedAt" | "userId"
>;

export const UpdateFeedParamsSchema = z
  .object({
    post_id: z
      .string()
      .min(1)
      .openapi({
        param: {
          name: "post_id",
          in: "path",
          schema: {
            type: "number",
          },
        },
        example: "1212121",
      }),
  })
  .openapi("UpdateFeedParam");

export const GetFeedsParamsSchema = z
  .object({
    limit: z
      .string()
      .min(1)
      .openapi({
        param: {
          name: "limit",
          in: "query",
          schema: {
            type: "number",
          },
        },
        example: "10",
      }),
    cursor: z
      .string()
      .optional()
      .openapi({
        param: {
          name: "cursor",
          in: "query",
          required: false,
          schema: {
            type: "number",
          },
        },
        example: "10",
      }),
  })
  .openapi("GetFeedsParam");

export const GetFeedParamsSchema = z
  .object({
    post_id: z
      .string()
      .min(1)
      .openapi({
        param: {
          name: "post_id",
          in: "path",
          schema: {
            type: "number",
          },
        },
        example: "1212121",
      }),
  })
  .openapi("GetFeedParam");

export const GetFeedsResSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: z.object({
      data: z.array(
        z.object({
          id: z.number().nullable(),
          content: z.string().nullable(),
          createdAt: z.string().nullable(),
          updatedAt: z.string().nullable(),
          userId: z.number().nullable(),
          userFullName: z.string().nullable(),
          userUsername: z.string().nullable(),
          userEmail: z.string().nullable(),
          userProfile: z.string().nullable(),
        })
      ),
      cursor: z.number().nullable(),
    }),
  })
  .openapi("GetFeedsBodyRes");

export const GetFeedResSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    body: z.object({
      id: z.number().nullable(),
      content: z.string().nullable(),
      createdAt: z.string().nullable(),
      updatedAt: z.string().nullable(),
      userId: z.number().nullable(),
      userFullName: z.string().nullable(),
      userUsername: z.string().nullable(),
      userEmail: z.string().nullable(),
      userProfile: z.string().nullable(),
    }),
  })
  .openapi("GetFeed2BodyRes");
