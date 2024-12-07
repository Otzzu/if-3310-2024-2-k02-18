import { serve } from "@hono/node-server";
import { swaggerUI } from "@hono/swagger-ui";
import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { apiRouter } from "./route/api.route.js";
import "dotenv/config";
import { cors } from "hono/cors";
import setupWebsocket from "./websocket/setup.js";
import { db } from "./db/index.js";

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

// const healthRoute = createRoute({
//   method: "get",
//   path: "/health",
//   operationId: "healthCheck",
//   responses: {
//     200: {
//       description: "service healthy",
//       content: {
//         "application/json": {
//           schema: z.object({
//             success: z.boolean(),
//             message: z.string(),
//           }),
//         },
//       },
//     },
//     500: {
//       description: "service unhealthy",
//       content: {
//         "application/json": {
//           schema: z.object({
//             success: z.boolean(),
//             message: z.string(),
//           }),
//         },
//       },
//     },
//   },
// });

async function checkDatabaseConnection() {
  try {
    await db.execute("SELECT 1");
    return true;
  } catch (error) {
    console.error("Database connection check failed:", error);
    return false;
  }
}

app.get("/healthcheck", async (c) => {
  const dbStatus = await checkDatabaseConnection();

  if (dbStatus) {
    return c.json({ success: true, message: "Service is healthy!" }, 200);
  } else {
    return c.json({ success: false, message: "Service is unhealthy!" }, 500);
  }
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
