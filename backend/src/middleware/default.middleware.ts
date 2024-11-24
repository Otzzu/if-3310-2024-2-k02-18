import type { Context, Env, Next } from "hono";

export async function changeResJWTAuth(c: Context<Env, string, {}>, next: Next) {
  await next();
  if (c.error) {
    if (c.res.status === 401) {
      c.res = undefined;
      c.res = new Response(
        JSON.stringify({
          success: false,
          message: "Unauthorized",
        })
      );
    }
  }
}
