import { OpenAPIHono } from "@hono/zod-openapi";
import { authRouter } from "./auth.route.js";
import { jwt } from "hono/jwt";
import { feedRouter } from "./feed.route.js";
import { getProfileRouter, updateProfileRouter } from "./profile.route.js";
import { changeResJWTAuth } from "../middleware/default.middleware.js";
import type { Variables } from "../index.js";
import { publicUserRouter, userRouter } from "./users.route.js";
import { connectionRouter } from "./connection.route.js";
import "dotenv/config";
import { chatRouter } from "./chat.route.js";
import { pushRouter } from "./push.route.js";

export function apiRouter() {
  const apiRoute = new OpenAPIHono<{ Variables: Variables }>();

  const unprotectedRoute = new OpenAPIHono<{ Variables: Variables }>();

  const protectedRoute = new OpenAPIHono<{ Variables: Variables }>();

  protectedRoute.use(
    "/*",
    changeResJWTAuth,
    jwt({
      secret: process.env.JWT_SECRET || "m3tY3BdcjpSIS0LjDFvIOGyxA3Hz1o_NVBh2uFfXVtHAb8IBzDFmbz2EI1gQKfpaRTkA1DjvOxsMkS99ZAFr_w",
      cookie: "token",
      alg: "HS512",
    })
  );

  unprotectedRoute.route("/", authRouter());
  unprotectedRoute.route("/profile", getProfileRouter());
  unprotectedRoute.route("/user", publicUserRouter());

  protectedRoute.route("/feed", feedRouter());
  protectedRoute.route("/profile", updateProfileRouter());
  protectedRoute.route("/user", userRouter());
  protectedRoute.route("/connection", connectionRouter());
  protectedRoute.route("/chat", chatRouter());
  protectedRoute.route("/push", pushRouter());

  apiRoute.route("/", unprotectedRoute);
  apiRoute.route("/", protectedRoute);

  return apiRoute;
}
