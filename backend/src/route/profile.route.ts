import { createRoute, OpenAPIHono } from "@hono/zod-openapi";
import { ParamsProfileSchema } from "../schema/profile.schema.js";
import { ErrResSchema } from "../schema/auth.schema.js";
import { getProfileController } from "../controller/profile.controller.js";

export const profileRoute = createRoute({
  method: "get",
  path: "/profile/{user_id}",
  tags: ["profile"],
  request: {
    params: ParamsProfileSchema,
  },
  security: [
    {
      Bearer: [],
    },
  ],
  responses: {
    200: {
      description: "Login successful",
      content: {
        "application/json": {
          schema: {},
          example: {
            success: true,
            message: "Login successful",
            body: {
              token:
                "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJqb2huX2RvZSIsImVtYWlsIjoiam9obi5kb2VAZXhhbXBsZS5jb20iLCJpYXQiOjE2NzQ0MDMwNjAsImV4cCI6MTY3NDQwNjY2MH0.7XPrR-JXa8OVhFbHI5P_AplrNQax9qrqDnWf8v9M_sI",
            },
          },
        },
      },
    },
    400: {
      description: "Invalid credentials",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Invalid credentials.",
          },
        },
      },
    },
    401: {
      description: "Identifer or password empty",
      content: {
        "application/json": {
          schema: {},
          example: {
            success: false,
            message: "Login failed!!",
            error: {
              fieldsError: {
                identifier: "Identifier is required",
                password: "Password is required",
              },
            },
          },
        },
      },
    },
  },
});


export function profileRouter() {
  const profileRoute = new OpenAPIHono();

  getProfileController(profileRoute);

  return profileRoute;
}