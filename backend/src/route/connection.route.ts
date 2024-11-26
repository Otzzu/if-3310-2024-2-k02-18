import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import {
  AcceptConnReqSchema,
  AccRejReqConnResSchema,
  CheckConnResSchema,
  DeleteConnReqSchema,
  DeleteConnResSchema,
  ReqConnReqSchema,
  ReqConnResSchema,
} from "../schema/connection.schema.js";
import { ErrResSchema } from "../schema/default.schema.js";
import {
  acceptConnectionController,
  checkConnectionController,
  deleteConnectionController,
  rejectConnectionController,
  reqConnController,
} from "../controller/connection.controller.js";

export const checkConnRoute = createRoute({
  method: "get",
  path: "/check",
  tags: ["connection"],
  operationId: "checkConnection",
  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    body: {
      content: {
        "application/json": {
          schema: AcceptConnReqSchema,
          example: {
            from_id: 1,
          },
        },
      },
    },
  },
  responses: {
    200: {
      description: "Success check connection",
      content: {
        "application/json": {
          schema: CheckConnResSchema,
          example: {
            success: true,
            message: "Success delete connection",
            body: "CONNECT",
          },
        },
      },
    },
    400: {
      description: "Invalid body request",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Body request not valid",
            error: {
              fieldErrors: {
                from_id: "from_id is reuired",
              },
            },
          },
        },
      },
    },
    500: {
      description: "Failed check connection",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Failed check connection",
          },
        },
      },
    },
  },
});

export const reqConnectionRoute = createRoute({
  method: "post",
  path: "/",
  tags: ["connection"],
  operationId: "makeConnection",
  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    body: {
      content: {
        "application/json": {
          schema: ReqConnReqSchema,
          example: {
            conn_user_id: 33,
          },
        },
      },
    },
  },
  responses: {
    200: {
      description: "Success make request connection data",
      content: {
        "application/json": {
          schema: ReqConnResSchema,
          example: {
            success: true,
            message: "Success make connection request",
            body: {
              fromId: 1,
              toId: 2,
              createdAt: "2023-11-23T15:10:00.000Z",
            },
          },
        },
      },
    },
    500: {
      description: "Failed make request connection data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Failed created connection request",
          },
        },
      },
    },
    404: {
      description: "User not found",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "User to connect not found",
          },
        },
      },
    },
    400: {
      description: "Invalid body request",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "You have been make connection request with that user",
          },
        },
      },
    },
  },
});

export const deleteConnectionRoute = createRoute({
  method: "delete",
  path: "/",
  tags: ["connection"],
  operationId: "deleteConnection",
  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    body: {
      content: {
        "application/json": {
          schema: AcceptConnReqSchema,
          example: {
            from_id: 1,
          },
        },
      },
    },
  },
  responses: {
    200: {
      description: "Success delete connection data",
      content: {
        "application/json": {
          schema: DeleteConnResSchema,
          example: {
            success: true,
            message: "Success delete connection",
            body: true,
          },
        },
      },
    },
    500: {
      description: "Failed delete connection data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Failed delete connection",
          },
        },
      },
    },
    404: {
      description: "Connection not found",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Connection between user not found",
          },
        },
      },
    },
    400: {
      description: "Invalid body request",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Body request not valid",
            error: {
              fieldErrors: {
                from_id: "from_id is reuired",
              },
            },
          },
        },
      },
    },
  },
});

export const acceptConnectionRoute = createRoute({
  method: "post",
  path: "/accept",
  tags: ["connection"],
  operationId: "acceptConnection",
  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    body: {
      content: {
        "application/json": {
          schema: AcceptConnReqSchema,
          example: {
            from_id: 1,
          },
        },
      },
    },
  },
  responses: {
    200: {
      description: "Success accept connection request data",
      content: {
        "application/json": {
          schema: AccRejReqConnResSchema,
          example: {
            success: true,
            message: "Success accept connection request",
            body: true,
          },
        },
      },
    },
    500: {
      description: "Failed accept connection request data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Failed accept connection",
          },
        },
      },
    },
    404: {
      description: "Connection request not found",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Connection request not found",
          },
        },
      },
    },
    400: {
      description: "Invalid body request",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Body request not valid",
            error: {
              fieldErrors: {
                from_id: "from_id is reuired",
              },
            },
          },
        },
      },
    },
  },
});

export const rejectConnectionRoute = createRoute({
  method: "post",
  path: "/reject",
  tags: ["connection"],
  operationId: "rejectConnection",

  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    body: {
      content: {
        "application/json": {
          schema: AcceptConnReqSchema,
          example: {
            from_id: 3,
          },
        },
      },
    },
  },
  responses: {
    200: {
      description: "Success reject connection request data",
      content: {
        "application/json": {
          schema: AccRejReqConnResSchema,
          example: {
            success: true,
            message: "Success reject connection request",
            body: true,
          },
        },
      },
    },
    500: {
      description: "Failed reject connection request data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Failed reject connection",
          },
        },
      },
    },
    404: {
      description: "Connection request not found",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Connection request not found",
          },
        },
      },
    },
    400: {
      description: "Invalid body request",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Body request not valid",
            error: {
              fieldErrors: {
                from_id: "from_id is required",
              },
            },
          },
        },
      },
    },
  },
});

export function connectionRouter() {
  const connectionRoute = new OpenAPIHono();

  reqConnController(connectionRoute);
  deleteConnectionController(connectionRoute);
  acceptConnectionController(connectionRoute);
  rejectConnectionController(connectionRoute);
  checkConnectionController(connectionRoute);
  return connectionRoute;
}
