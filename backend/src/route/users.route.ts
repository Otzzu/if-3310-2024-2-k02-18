import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import {
  GetConnectionParamsSchema,
  GetUserConnReqResSchema,
  GetUserConnResSchema,
  GetUsersParamsSchema,
  GetUsersSchema,
  SelfResSchema,
} from "../schema/users.schema.js";
import {
  getConnectionReqController,
  getSelfController,
  getUsersConnectionController,
  getUsersController,
} from "../controller/users.controller.js";
import { ErrResSchema } from "../schema/default.schema.js";

export const getSelfRoute = createRoute({
  method: "get",
  path: "/self",
  tags: ["users"],
  operationId: "self",
  security: [
    {
      CookieAuth: [],
    },
  ],
  responses: {
    200: {
      description: "Success get users data",
      content: {
        "application/json": {
          schema: SelfResSchema,
          example: {
            success: true,
            message: "success get self data",
            body: {
              id: 1,
              username: "john_doe",
              email: "john.doe@example.com",
              fullName: "John Doe",
              profilePhotoPath: "/images/profiles/john.jpg",
            },
          },
        },
      },
    },
    404: {
      description: "Failed get users data",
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
    401: {
      description: "Unauthorized",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Unauthorized",
          },
        },
      },
    },
  },
});

export const getUsersRoute = createRoute({
  method: "get",
  path: "/",
  tags: ["users"],
  operationId: "getUsers",
  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    query: GetUsersParamsSchema,
  },
  responses: {
    200: {
      description: "Success get users data",
      content: {
        "application/json": {
          schema: GetUsersSchema,
          example: [
            {
              id: 1,
              username: "john_doe",
              email: "john.doe@example.com",
              fullName: "John Doe",
              profilePhotoPath: "/images/profiles/john.jpg",
            },
            {
              id: 2,
              username: "jane_doe",
              email: "jane.doe@example.com",
              fullName: null,
              profilePhotoPath: "/images/profiles/jane.jpg",
            },
          ],
        },
      },
    },
    500: {
      description: "Failed get users data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Failed get users data",
          },
        },
      },
    },
  },
});

export const getUsersConnectionRoute = createRoute({
  method: "get",
  path: "/{user_id}/connection",
  tags: ["users"],
  operationId: "getUserConnections",
  request: {
    params: GetConnectionParamsSchema,
  },
  responses: {
    200: {
      description: "Success get connection data",
      content: {
        "application/json": {
          schema: GetUserConnResSchema,
          example: {
            success: true,
            message: "Success get connection data",
            body: {
              user_connection: [
                {
                  id: 1,
                  username: "o",
                  email: "zes@gmail.com",
                  fullName: "John Doe",
                  profilePhotoPath: "/images/profiles/john.jpg",
                  fromId: 1,
                  toId: 10,
                  connCreatedAt: "2023-11-23T15:00:00.000Z",
                },
                {
                  id: 2,
                  username: "b",
                  email: "zes2@gmail.com",
                  fullName: null,
                  profilePhotoPath: "/images/profiles/jane.jpg",
                  fromId: 10,
                  toId: 2,
                  connCreatedAt: "2023-11-23T15:00:00.000Z",
                },
              ],
              id: 10,
              fullName: "Main User",
              profilePhotoPath: "/images/profiles/main.jpg",
              username: "r",
              email: "zes2e@gmail.com",
            },
          },
        },
      },
    },
    500: {
      description: "Failed get connection data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Failed get connection data",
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
            message: "user id not given in url!!",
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

export const getUsersConnectionReqRoute = createRoute({
  method: "get",
  path: "/connection_req",
  tags: ["users"],
  operationId: "getUserConnectionReqs",
  security: [
    {
      CookieAuth: [],
    },
  ],
  responses: {
    200: {
      description: "Success get connection request data",
      content: {
        "application/json": {
          schema: GetUserConnReqResSchema,
          example: {
            success: true,
            message: "Success get connection request data",
            body: {
              connection_req: [
                {
                  id: 1,
                  username: "john_doe",
                  email: "john@example.com",
                  fullName: "John Doe",
                  profilePhotoPath: "/images/profiles/john.jpg",
                  connReqCreatedAt: "2023-11-23T15:00:00.000Z",
                },
                {
                  id: 2,
                  username: "jane_doe",
                  email: "jane@example.com",
                  fullName: null,
                  profilePhotoPath: "/images/profiles/jane.jpg",
                  connReqCreatedAt: "2023-11-23T15:00:00.000Z",
                },
              ],
              id: 10,
              username: "main_user",
              email: "main_user@example.com",
              fullName: "Main User",
              profilePhotoPath: "/images/profiles/main.jpg",
            },
          },
        },
      },
    },
    500: {
      description: "Failed get connection request data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Failed get connection request data",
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
            message: "user id not given in url!!",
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

export function userRouter() {
  const userRoute = new OpenAPIHono();
  getConnectionReqController(userRoute);
  getSelfController(userRoute);
  return userRoute;
}

export function publicUserRouter() {
  const userRoute = new OpenAPIHono();
  getUsersConnectionController(userRoute);
  getUsersController(userRoute);

  return userRoute;
}
