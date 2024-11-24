import { OpenAPIHono } from "@hono/zod-openapi";
import { authRouter } from "./auth.route.js";
import { profileRouter } from "./profile.route.js";
import { jwt } from "hono/jwt";
import { feedRouter } from "./feed.route.js";

export function apiRouter() {
  const apiRoute = new OpenAPIHono();

  const unprotectedRoute = new OpenAPIHono();

  const protectedRoute = new OpenAPIHono();

  protectedRoute.use(
    "/*",
    async (c, next) => {
      await next();
      if (c.error) {
        if (c.res.status === 401) {
          c.res = undefined;
          c.res = new Response(
            JSON.stringify({
              success: false,
              message: "Unauthorized",
            })
          );
        }
      }
    },
    jwt({
      secret: process.env.JWT_SECRET,
    })
  );

  unprotectedRoute.route("/", authRouter());
  unprotectedRoute.route("/profile", profileRouter());

  protectedRoute.route("/feed", feedRouter());

  apiRoute.route("/", unprotectedRoute);
  apiRoute.route("/", protectedRoute);

  return apiRoute;
}
