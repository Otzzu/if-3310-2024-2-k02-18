import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { DeleteConnReqSchema, ReqConnReqSchema } from "../schema/connection.schema.js";

export const reqConnectionRoute = createRoute({
  method: "post",
  path: "/",
  tags: ["connection"],
  security: [
    {
      Bearer: [],
    },
  ],
  request: {
    body: {
      content: {
        "application/json": {
          schema: ReqConnReqSchema,
          example: {},
        },
      },
    },
  },
  responses: {
    200: {
      description: "Success make request connection data",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    500: {
      description: "Failed make request connection data",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    404: {
      description: "User not found",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    400: {
      description: "Invalid body request",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
  },
});

export const deleteConnectionRoute = createRoute({
  method: "delete",
  path: "/",
  tags: ["connection"],
  security: [
    {
      Bearer: [],
    },
  ],
  request: {
    body: {
      content: {
        "application/json": {
          schema: DeleteConnReqSchema,
          example: {},
        },
      },
    },
  },
  responses: {
    200: {
      description: "Success delete connection data",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    500: {
      description: "Failed delete connection data",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    404: {
      description: "Connection not found",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
    400: {
      description: "Invalid body request",
      content: {
        "application/json": {
          schema: z.any(),
        },
      },
    },
  },
});

export function connectionRouter() {
  const connectionRoute = new OpenAPIHono();
  return connectionRoute;
}
