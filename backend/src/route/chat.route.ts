import { createRoute, OpenAPIHono } from "@hono/zod-openapi";
import {
  GetChatHistoryParamsSchema,
  GetChatHistoryQueriesSchema,
  GetChatHistoryResSchema,
} from "../schema/chat.schema.js";
import { ErrResSchema } from "../schema/default.schema.js";
import { getChatHistoryController } from "../controller/chat.controller.js";

export const getChatHistory = createRoute({
  method: "get",
  path: "/{to_id}",
  tags: ["chat"],
  operationId: "getChatHistory",
  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    params:GetChatHistoryParamsSchema,
    query: GetChatHistoryQueriesSchema
  },
  responses: {
    200: {
      description: "Success get chat history data",
      content: {
        "application/json": {
          schema: GetChatHistoryResSchema,
          example: {
            success: true,
            message: "Chat history retrieved successfully.",
            body: {
              data: [
                {
                  fromId: 123,
                  toId: 456,
                  message: "Hello, how are you?",
                  timestamp: "2024-11-28T10:30:00Z",
                  id: 1,
                },
                {
                  fromId: 456,
                  toId: 123,
                  message: "I'm good, thanks! How about you?",
                  timestamp: "2024-11-28T10:31:00Z",
                  id: 2,
                },
                {
                  fromId: 123,
                  toId: 456,
                  message: "I'm doing well, thanks for asking!",
                  timestamp: "2024-11-28T10:32:00Z",
                  id: 3,
                },
              ], 
              nextCursor: "2024-11-28T10:30:00Z"
            },
          },
        },
      },
    },
    500: {
      description: "Failed get chat history data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Failed get chat history data",
          },
        },
      },
    },
    404: {
      description: "User not found",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "User not found",
          },
        },
      },
    },
    400: {
      description: "Invalid given url",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Url request not valid!!",
            error: {
              fieldErrors: {
                user_id: "user_id is required.",
              },
            },
          },
        },
      },
    },
  },
});

export function chatRouter() {
  const chatRoute = new OpenAPIHono();

  getChatHistoryController(chatRoute);
  

  return chatRoute;
}
