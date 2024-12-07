import { createRoute, OpenAPIHono } from "@hono/zod-openapi";
import { ErrResSchema } from "../schema/default.schema.js";
import {
  PushLogoutSchema,
  PushSubscriptionSchema,
} from "../schema/push.schema.js";
import {
  logoutPushController,
  registerPushController,
} from "../controller/push.controller.js";

export const registerPushRoute = createRoute({
  operationId: "registerPush",
  tags: ["push"],
  method: "post",
  path: "/register",
  request: {
    body: {
      content: {
        "application/json": {
          schema: PushSubscriptionSchema,
          example: {
            endpoint: "https://fcm.googleapis.com/fcm/send/abc123xyz456",
            keys: {
              p256dh:
                "BHR3aJqcnI+MvIuIaPZ6J5BX4eTnJ9I+LBprH3od2nTq0CymI+DzLkwX1mT6oJqO0YZfbu8T6f3TpTa9f0h4ehE=",
              auth: "sTZwz8eqLhT0Shk6dQF7Zw==",
            },
          },
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: "Push subscription registered",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: true,
            message: "Successfull registered push subscription",
          },
        },
      },
    },
    400: {
      description: "Validation error",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Body request is not valid",
            error: {
              fieldErrors: {
                endpoint: "enpoint is required.",
              },
            },
          },
        },
      },
    },
  },
});

export const pushLogoutRoute = createRoute({
  operationId: "logoutPush",
  tags: ["push"],
  method: "put",
  path: "/logout",
  request: {
    body: {
      content: {
        "application/json": {
          schema: PushLogoutSchema,
          example: {
            endpoint: "https://fcm.googleapis.com/fcm/send/abc123xyz456",
          },
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description: "Push subscription logged out",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: true,
            message: "Successfull logout push subscription",
          },
        },
      },
    },
    400: {
      description: "Validation error",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Body request is not valid",
            error: {
              fieldErrors: {
                endpoint: "enpoint is required.",
              },
            },
          },
        },
      },
    },
  },
});

export function pushRouter() {
  const pushRoute = new OpenAPIHono();
  registerPushController(pushRoute);
  logoutPushController(pushRoute);
  return pushRoute;
}
