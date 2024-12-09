import "dotenv/config";
import { OpenAPIHono } from "@hono/zod-openapi";
import { loginRoute, logoutRoute, registerRoute } from "../route/auth.route.js";
import { authService } from "../lib/container.js";
import { deleteCookie, setCookie } from "hono/cookie";
import { redis } from "../db/index.js";

export function loginController(route: OpenAPIHono) {
  route.openapi(loginRoute, async (c) => {
    const { identifier, password } = c.req.valid("json");

    const error: any = {};

    if (!identifier) {
      error.identifier = "Identifier is required";
    }

    if (!password || password.length < 8 || password.length > 20) {
      error.password = "Password must be between 8-20";
    }

    if (Object.keys(error).length !== 0) {
      return c.json(
        {
          success: false,
          message: "Login failed!!",
          error: {
            fieldErrors: {
              ...error,
            },
          },
        },
        400
      );
    }

    const token = await authService.login(identifier, password);

    if (!token) {
      return c.json(
        {
          success: false,
          message: "Invalid credentials.",
        },
        401
      );
    }

    setCookie(c, "token", token, {
      maxAge: 3600,
      sameSite: "strict",
      httpOnly: true,
    });

    return c.json(
      {
        message: "Login sucessfull",
        success: true,
        body: {
          token: token,
        },
      },
      200
    );
  });
}

export function registerController(route: OpenAPIHono) {
  route.openapi(registerRoute, async (c) => {
    const { email, name, password, username } = c.req.valid("json");

    const error: any = {};

    if (!email) {
      error.email = "Email is required";
    }

    if (!name) {
      error.name = "Name is required";
    }

    if (!username) {
      error.username = "Username is required";
    }

    if (!password || password.length < 8 || password.length > 20) {
      error.password = "Password must be between 8-20";
    }

    if (Object.keys(error).length !== 0) {
      return c.json(
        {
          success: false,
          message: "Register failed!!",
          error: {
            fieldErrors: {
              ...error,
            },
          },
        },
        400
      );
    }

    const res = await authService.register(email, name, username, password);

    if (!res.success) {
      if (res.error) {
        return c.json(
          {
            success: false,
            message: "Register failed!!",
            error: {
              fieldErrors: {
                ...res.error,
              },
            },
          },
          400
        );
      } else {
        return c.json(
          {
            success: false,
            message: "Error create user!!",
          },
          500
        );
      }
    }

    setCookie(c, "token", res.data!, {
      maxAge: 3600,
      sameSite: "strict",
      httpOnly: true,
    });

    const keys = await redis.keys("users");
    if (keys) await redis.del([...keys]);

    return c.json(
      {
        message: "Register sucessfull",
        success: true,
        body: {
          token: res.data!,
        },
      },
      200
    );
  });
}

export function logoutController(route: OpenAPIHono) {
  route.openapi(logoutRoute, async (c) => {
    deleteCookie(c, "token");
    return c.json(
      {
        success: true,
        message: "Logout successfull",
      },
      200
    );
  });
}
