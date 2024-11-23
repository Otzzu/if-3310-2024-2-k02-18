import type { OpenAPIHono } from "@hono/zod-openapi";
import { profileRoute } from "../route/profile.route.js";

export function getProfileController(route: OpenAPIHono) {
  route.openapi(profileRoute, c => {
    return c.json({
      success: false,
      message: "",
      
    }, 400)
  })
}