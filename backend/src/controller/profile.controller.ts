import type { OpenAPIHono } from "@hono/zod-openapi";
import { profileRoute, updateProfileRoute } from "../route/profile.route.js";

export function getProfileController(route: OpenAPIHono) {
  route.openapi(profileRoute, c => {
    return c.json({
      success: false,
      message: "",
      
    }, 400)
  })
}


export function updateProfileController(route: OpenAPIHono) {
  route.openapi(updateProfileRoute, c => {
    return c.json({
      success: false,
      message: "",
      
    }, 400)
  })
}
