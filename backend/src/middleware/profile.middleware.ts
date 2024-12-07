import type { Context, Next } from "hono";
import { connectionRepo } from "../lib/container.js";
import { verify } from "hono/jwt";
import type { JWTPayload } from "hono/utils/jwt/types";
import type { Variables } from "../index.js";
import { getCookie } from "hono/cookie";

export const getProfileMiddleware = async (
  c: Context<{ Variables: Variables }, never, {}>,
  next: Next
) => {
  const userId = c.req.param("user_id")!;

  const headerAuth = getCookie(c, "token");

  let levelAccess = -1;
  let payload: JWTPayload | undefined = undefined;
  if (!headerAuth) {
    levelAccess = 1;
  } else {
    try {
      payload = await verify(
        headerAuth,
        process.env.JWT_SECRET ||
          "m3tY3BdcjpSIS0LjDFvIOGyxA3Hz1o_NVBh2uFfXVtHAb8IBzDFmbz2EI1gQKfpaRTkA1DjvOxsMkS99ZAFr_w",
        "HS512"
      );
    } catch (error) {
      return c.json(
        {
          success: false,
          message: "Unauthorized, invalid jwt",
        },
        401
      );
    }

    if (payload.userId === Number.parseInt(userId)) {
      levelAccess = 4;
    } else {
      const existConnection = await connectionRepo.findByTwoUserId(
        Number.parseInt(userId),
        payload.userId as number
      );

      if (!existConnection) {
        levelAccess = 2;
      } else {
        levelAccess = 3;
      }
    }
  }

  // console.log(payload);
  // console.log(levelAccess, userId);

  c.set("levelAccess", levelAccess);
  c.set("jwtPayload", payload);

  await next();
};
