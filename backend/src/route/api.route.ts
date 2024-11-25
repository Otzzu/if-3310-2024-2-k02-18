import { OpenAPIHono } from "@hono/zod-openapi";
import { authRouter } from "./auth.route.js";
import { jwt } from "hono/jwt";
import { feedRouter } from "./feed.route.js";
import { getProfileRouter, updateProfileRouter } from "./profile.route.js";
import { changeResJWTAuth } from "../middleware/default.middleware.js";
import type { Variables } from "../index.js";
import { publicUserRouter, userRouter } from "./users.route.js";
import { connectionRouter } from "./connection.route.js";

export function apiRouter() {
  const apiRoute = new OpenAPIHono<{ Variables: Variables }>();

  const unprotectedRoute = new OpenAPIHono<{ Variables: Variables }>();

  const protectedRoute = new OpenAPIHono<{ Variables: Variables }>();

  protectedRoute.use(
    "/*",
    changeResJWTAuth,
    jwt({
      secret: process.env.JWT_SECRET,
      cookie: "auth_token"
    })
  );

  unprotectedRoute.route("/", authRouter());
  unprotectedRoute.route("/profile", getProfileRouter());
  unprotectedRoute.route("/user", publicUserRouter());
  
  protectedRoute.route("/feed", feedRouter());
  protectedRoute.route("/profile", updateProfileRouter());
  protectedRoute.route("/user", userRouter());
  protectedRoute.route("/connection", connectionRouter());

  apiRoute.route("/", unprotectedRoute);
  apiRoute.route("/", protectedRoute);

  return apiRoute;
}
