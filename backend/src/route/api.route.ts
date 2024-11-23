import { OpenAPIHono } from "@hono/zod-openapi";
import { authRouter } from "./auth.route.js";
import { profileRouter } from "./profile.route.js";
import { bearerAuth } from "hono/bearer-auth";

export function apiRouter() {
  const apiRoute = new OpenAPIHono();

  const unprotectedRoute = new OpenAPIHono();

  const protectedRoute = new OpenAPIHono();
  protectedRoute.use("/*", bearerAuth({
    verifyToken: async (token, c) => {
      return token === 'dynamic-token'
    } 
  }))

  unprotectedRoute.route("/", authRouter());

  protectedRoute.route("/", profileRouter());

  apiRoute.route("/", unprotectedRoute);
  apiRoute.route("/", protectedRoute);

  return apiRoute;
}
