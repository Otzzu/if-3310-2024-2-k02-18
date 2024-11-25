import type { Context, Env, Next } from "hono";

export async function changeResJWTAuth(
  c: Context<Env, string, {}>,
  next: Next
) {
  await next();
  // console.log(c.req.header("Cookie"));
  if (c.error) {
    if (c.res.status === 401) {
      // console.log(c.res.status, c.error);
      c.res = undefined;
      c.res = new Response(
        JSON.stringify({
          success: false,
          message: "Unauthorized",
        }),
        { status: 401 }
      );
    }
  }
}
