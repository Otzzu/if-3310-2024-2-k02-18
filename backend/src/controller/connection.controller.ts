import { connectionService } from "../lib/container.js";
import type { OpenAPIHono } from "@hono/zod-openapi";
import {
  acceptConnectionRoute,
  checkConnRoute,
  deleteConnectionRoute,
  rejectConnectionRoute,
  reqConnectionRoute,
} from "../route/connection.route.js";

export function reqConnController(route: OpenAPIHono) {
  route.openapi(reqConnectionRoute, async (c) => {
    const { conn_user_id } = c.req.valid("json");
    const payload = c.get("jwtPayload");

    if (conn_user_id === undefined || conn_user_id === null) {
      return c.json(
        {
          success: false,
          message: "Body request not valid",
          error: {
            fieldErrors: {
              conn_user_id: "conn_user_id is required",
            },
          },
        },
        400
      );
    }

    if (conn_user_id === payload.userId) {
      return c.json(
        {
          success: false,
          message: "Cannot make connection with yourself",
        },
        400
      );
    }
    const res = await connectionService.makeConnectionReq(
      payload.userId,
      conn_user_id
    );

    if (res.type === 3) {
      return c.json(
        {
          success: false,
          message: res.error!,
        },
        500
      );
    } else if (res.type === 2) {
      return c.json(
        {
          success: false,
          message: res.error!,
        },
        400
      );
    } else if (res.type === 1) {
      return c.json(
        {
          success: false,
          message: res.error!,
        },
        404
      );
    }

    return c.json(
      {
        success: true,
        message: "Success make connection request",
        body: res.data!,
      },
      200
    );
  });
}

export function deleteConnectionController(route: OpenAPIHono) {
  route.openapi(deleteConnectionRoute, async (c) => {
    const { conn_user_id } = c.req.valid("json");
    const payload = c.get("jwtPayload");

    const err: any = {};

    if (conn_user_id === undefined || conn_user_id === null) {
      err.conn_user_id = "conn_user_id is required";
    }

    if (Object.keys(err).length !== 0) {
      return c.json(
        {
          success: false,
          message: "Body request not valid",
          error: {
            fieldErrors: {
              ...err,
            },
          },
        },
        400
      );
    }

    const res = await connectionService.deleteConn(conn_user_id, payload.userId);

    if (res.type === 3) {
      return c.json(
        {
          success: false,
          message: res.error!,
        },
        500
      );
    } else if (res.type === 1) {
      return c.json(
        {
          success: false,
          message: res.error!,
        },
        404
      );
    }

    return c.json(
      {
        success: true,
        message: "Success delete connection",
        body: res.data!,
      },
      200
    );
  });
}

export function acceptConnectionController(route: OpenAPIHono) {
  route.openapi(acceptConnectionRoute, async (c) => {
    const { from_id } = c.req.valid("json");
    const payload = c.get("jwtPayload");
    if (from_id === undefined || from_id === null) {
      return c.json(
        {
          success: false,
          message: "Body request not valid",
          error: {
            fieldErrors: {
              from_id: "form_id is required",
            },
          },
        },
        400
      );
    }

    const res = await connectionService.acceptConnReq(from_id, payload.userId);

    if (res.type === 3) {
      return c.json(
        {
          success: false,
          message: res.error!,
        },
        500
      );
    } else if (res.type === 1) {
      return c.json(
        {
          success: false,
          message: res.error!,
        },
        404
      );
    }

    return c.json(
      {
        success: true,
        message: "Success accept connection request",
        body: res.data!,
      },
      200
    );
  });
}

export function checkConnectionController(route: OpenAPIHono) {
  route.openapi(checkConnRoute, async (c) => {
    const payload = c.get("jwtPayload");
    const { user_id } = c.req.valid("param");
    if (user_id === undefined || user_id === null) {
      return c.json(
        {
          success: false,
          message: "Body request not valid",
          error: {
            fieldErrors: {
              user_id: "user_id is required",
            },
          },
        },
        400
      );
    }

    const res = await connectionService.checkConnection(
      payload.userId,
      Number.parseInt(user_id)
    );

    if (res.type === 3) {
      return c.json(
        {
          success: false,
          message: res.error!,
        },
        500
      );
    }

    return c.json(
      {
        success: true,
        message: "Success check connection",
        body: res.data! as "CONNECT" | "PENDING" | "UNCONNECT",
      },
      200
    );
  });
}

export function rejectConnectionController(route: OpenAPIHono) {
  route.openapi(rejectConnectionRoute, async (c) => {
    const { from_id } = c.req.valid("json");
    const payload = c.get("jwtPayload");
    if (from_id === undefined || from_id === null) {
      return c.json(
        {
          success: false,
          message: "Body request not valid",
          error: {
            fieldErrors: {
              from_id: "form_id is required",
            },
          },
        },
        400
      );
    }

    const res = await connectionService.rejectConnReq(from_id, payload.userId);

    if (res.type === 3) {
      return c.json(
        {
          success: false,
          message: res.error!,
        },
        500
      );
    } else if (res.type === 1) {
      return c.json(
        {
          success: false,
          message: res.error!,
        },
        404
      );
    }

    return c.json(
      {
        success: true,
        message: "Success reject connection request",
        body: res.data!,
      },
      200
    );
  });
}
