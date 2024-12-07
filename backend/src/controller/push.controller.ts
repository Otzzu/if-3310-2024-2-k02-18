import type { OpenAPIHono } from "@hono/zod-openapi";
import { pushLogoutRoute, registerPushRoute } from "../route/push.route.js";
import { pushService } from "../lib/container.js";

export function registerPushController(route: OpenAPIHono) {
  route.openapi(registerPushRoute, async (c) => {
    await pushService.createOrUpdate({
      ...c.req.valid("json"),
      userId: c.get("jwtPayload").userId,
    });

    return c.json(
      {
        success: true,
        message: "Successfull registered push subscription",
      },
      201
    );
  });
}

export function logoutPushController(route: OpenAPIHono) {
  route.openapi(pushLogoutRoute, async (c) => {
    await pushService.putLogout({ ...c.req.valid("json") });

    return c.json(
      {
        success: true,
        message: "Successfull registered push subscription",
      },
      200
    );
  });
}
