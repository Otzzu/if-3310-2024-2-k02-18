import { serve } from "@hono/node-server";
import { swaggerUI } from "@hono/swagger-ui";
import { OpenAPIHono } from "@hono/zod-openapi";
import { apiRouter } from "./route/api.route.js";
import "dotenv/config";
import { cors } from "hono/cors";
import setupWebsocket from "./websocket/setup.js";

export type Variables = {
  levelAccess: number;
};

const app = new OpenAPIHono<{ Variables: Variables }>({
  defaultHook: (result, c) => {
    if (!result.success) {
      return c.json(
        {
          success: false,
          message: "Invalid input",
          errors: result.error.flatten(),
        },
        400
      );
    }
  },
});

app.use(
  "*",
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:4173",
      "http://frontend:80",
      "http://frontend:5173",
    ],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "HEAD"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.doc("/doc", {
  openapi: "3.1.0",
  info: {
    version: "1.0.0",
    title: "Tubes 2 WBD API",
  },
  tags: [
    { name: "auth", description: "Auth API" },
    { name: "profile", description: "Profile API" },
    { name: "feed", description: "Feed API" },
    { name: "users", description: "User API" },
    { name: "connection", description: "Connection API" },
    { name: "chat", description: "Chat API" },
    { name: "push", description: "Push API" },
  ],
});

app.openAPIRegistry.registerComponent("securitySchemes", "CookieAuth", {
  type: "apiKey",
  in: "cookie",
  name: "auth_token",
});

app.get("/swagger", swaggerUI({ url: "/doc", withCredentials: true }));

app.route("/api", apiRouter());

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

const port = process.env.PORT ? Number.parseInt(process.env.PORT) : 3000;
console.log(`Server is running on http://localhost:${port}`);
// console.log("jwt", process.env);

const httpServer = serve({
  fetch: app.fetch,
  port,
});

setupWebsocket(httpServer);
