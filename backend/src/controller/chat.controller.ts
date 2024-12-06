import type { OpenAPIHono } from "@hono/zod-openapi";
import { getChatHistory, getListChat } from "../route/chat.route.js";
import { chatService } from "../lib/container.js";

export function getListChatController(route: OpenAPIHono) {
  route.openapi(getListChat, async (c) => {
    // console.log("tes asu");
    const payload = c.get("jwtPayload");

    const res = await chatService.getUserAndLastChat(payload.userId);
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
        message: "Success get list chat",
        body: res.data!,
      },
      200
    );
  });
}

export function getChatHistoryController(route: OpenAPIHono) {
  route.openapi(getChatHistory, async (c) => {
    const { to_id } = c.req.valid("param");
    const payload = c.get("jwtPayload");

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
      Number.parseInt(to_id)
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
        body: res.data!,
      },
      200
    );
  });
}
