import { createRoute, OpenAPIHono } from "@hono/zod-openapi";
import {
  GetChatHistoryParamsSchema,
  GetChatHistoryResSchema,
  GetListChatResSchema,
} from "../schema/chat.schema.js";
import { ErrResSchema } from "../schema/default.schema.js";
import {
  getChatHistoryController,
  getListChatController,
} from "../controller/chat.controller.js";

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
    params: GetChatHistoryParamsSchema,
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
            body: [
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
                to_id: "to_id is required.",
              },
            },
          },
        },
      },
    },
  },
});

export const getListChat = createRoute({
  method: "get",
  path: "/list",
  tags: ["chat"],
  operationId: "getListChat",
  security: [
    {
      CookieAuth: [],
    },
  ],

  responses: {
    200: {
      description: "Success get list chat data",
      content: {
        "application/json": {
          schema: GetListChatResSchema,
          example: {
            success: true,
            message: "Chat history retrieved successfully.",
            body: [
              {
                user_data: {
                  id: 1,
                  username: "john_doe",
                  fullName: "John Doe",
                },
                message: "Hello, how are you?",
                fromId: 1,
                toId: 2,
                timestamp: "2024-12-06T12:00:00Z",
                id: 101,
              },
              {
                user_data: {
                  id: 2,
                  username: "jane_doe",
                  fullName: "Jane Doe",
                },
                message: "I am doing great, thank you!",
                fromId: 2,
                toId: 1,
                timestamp: "2024-12-06T12:05:00Z",
                id: 102,
              },
            ],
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
    500: {
      description: "Failed get list chat data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Failed get list chat data",
          },
        },
      },
    },
  },
});

export function chatRouter() {
  const chatRoute = new OpenAPIHono();

  getListChatController(chatRoute);
  getChatHistoryController(chatRoute);

  return chatRoute;
}
