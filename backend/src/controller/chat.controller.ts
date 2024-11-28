import type { OpenAPIHono } from "@hono/zod-openapi";
import { getChatHistory } from "../route/chat.route.js";
import { chatService } from "../lib/container.js";

export function getChatHistoryController(route: OpenAPIHono) {
  route.openapi(getChatHistory, async (c) => {
    const { limit, cursor } = c.req.valid("query");
    const { to_id } = c.req.valid("param");
    const payload = c.get("jwtPayload");

    if (!limit) {
      return c.json(
        {
          success: false,
          message: "Url request not valid",
          error: {
            fieldErrors: {
              limit: "limit is required",
            },
          },
        },
        400
      );
    }
    if (!to_id) {
      return c.json(
        {
          success: false,
          message: "Url request not valid",
          error: {
            fieldErrors: {
              to_id: "to_id is required",
            },
          },
        },
        400
      );
    }

    const res = await chatService.getChatHistory(
      payload.userId,
      Number.parseInt(to_id),
      Number.parseInt(limit),
      cursor
    );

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
        message: "Success get chat history",
        body: {
          data: res.data!,
          nextCursor:
            res.data && res.data.length === Number.parseInt(limit)
              ? res.data[0].timestamp
              : "",
        },
      },
      200
    );
  });
}
