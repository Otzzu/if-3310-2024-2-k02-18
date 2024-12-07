import { createRoute, OpenAPIHono } from "@hono/zod-openapi";
import {
  HeaderSetCookieSchema,
  LoginReqSchema,
  LoginResSchema,
  RegisterReqSchema,
} from "../schema/auth.schema.js";
import { ErrResSchema } from "../schema/default.schema.js";
import {
  loginController,
  logoutController,
  registerController,
} from "../controller/auth.controller.js";

export const loginRoute = createRoute({
  method: "post",
  path: "/login",
  tags: ["auth"],
  operationId: "login",
  request: {
    body: {
      content: {
        "application/json": {
          schema: LoginReqSchema,
          example: {
            identifier: "otzzu",
            password: "12345678",
          },
        },
      },
    },
  },
  responses: {
    200: {
      description: "Login successful",
      headers: HeaderSetCookieSchema,
      content: {
        "application/json": {
          schema: LoginResSchema,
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
    401: {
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
    400: {
      description: "Identifer or password empty",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Login failed!!",
            error: {
              fieldErrors: {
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

export const registerRoute = createRoute({
  method: "post",
  path: "/register",
  tags: ["auth"],
  operationId: "register",
  request: {
    body: {
      content: {
        "application/json": {
          schema: RegisterReqSchema,
          example: {
            username: "otzzu",
            password: "12345678",
            email: "tes@gmail.com",
            name: "mesach harmasendro",
          },
        },
      },
    },
  },
  responses: {
    200: {
      description: "Register successful and auto login",
      headers: HeaderSetCookieSchema,
      content: {
        "application/json": {
          schema: LoginResSchema,
          example: {
            success: true,
            message: "Register successful",
            body: {
              token:
                "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJqb2huX2RvZSIsImVtYWlsIjoiam9obi5kb2VAZXhhbXBsZS5jb20iLCJpYXQiOjE2NzQ0MDMwNjAsImV4cCI6MTY3NDQwNjY2MH0.7XPrR-JXa8OVhFbHI5P_AplrNQax9qrqDnWf8v9M_sI",
            },
          },
        },
      },
    },

    400: {
      description: "There some input data that not valid",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Register failed!!",
            error: {
              fieldErrors: {
                username: "Username required.",
                password: "Password length must between 8-10",
                email: "Email has been used",
              },
            },
          },
        },
      },
    },
    500: {
      description: "Error create user",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Register failed!!",
          },
        },
      },
    },
  },
});

export const logoutRoute = createRoute({
  method: "post",
  path: "/logout",
  tags: ["auth"],
  operationId: "logout",
  security: [
    {
      CookieAuth: [],
    },
  ],
  responses: {
    200: {
      description: "Success logout user",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: true,
            message: "Logout success",
          },
        },
      },
    },
    400: {
      description: "Logout failed no cookie",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Logout failed cookie not provided!!",
          },
        },
      },
    },
  },
});

export function authRouter() {
  const authRoute = new OpenAPIHono();

  loginController(authRoute);
  registerController(authRoute);

  return authRoute;
}

export function protectedAuthRouter() {
  const authRoute = new OpenAPIHono();

  logoutController(authRoute);

  return authRoute;
}
