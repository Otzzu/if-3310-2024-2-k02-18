import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import {
  GetConnectionParamsSchema,
  GetUsersParamsSchema,
} from "../schema/users.schema.js";
import {
  getConnectionReqController,
  getUsersConnectionController,
  getUsersController,
} from "../controller/users.controller.js";

export const getUsersRoute = createRoute({
  method: "get",
  path: "/",
  tags: ["users"],

  security: [
    {
      Bearer: [],
    },
  ],
  request: {
    params: GetUsersParamsSchema,
  },
  responses: {
    200: {
      description: "Success get users data",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
  },
});

export const getUsersConnectionRoute = createRoute({
  method: "get",
  path: "/{user_id}/connection",
  tags: ["users"],

  request: {
    params: GetConnectionParamsSchema,
  },
  responses: {
    200: {
      description: "Success get connection data",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    500: {
      description: "Failed get connection data",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    400: {
      description: "Invalid given url",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    404: {
      description: "User not found",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
  },
});

export const getUsersConnectionReqRoute = createRoute({
  method: "get",
  path: "/{user_id}/connection_req",
  tags: ["users"],

  request: {
    params: GetConnectionParamsSchema,
  },
  responses: {
    200: {
      description: "Success get connection data",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    500: {
      description: "Failed get connection data",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    404: {
      description: "User not found",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    400: {
      description: "Invalid given url",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
  },
});

export function userRouter() {
  const userRoute = new OpenAPIHono();
  getUsersController(userRoute);
  getConnectionReqController(userRoute);
  return userRoute;
}

export function publicUserRouter() {
  const userRoute = new OpenAPIHono();
  getUsersConnectionController(userRoute);
  return userRoute;
}
