import type { Context, Next } from "hono";
import { connectionRepo } from "../lib/container.js";
import { verify } from "hono/jwt";
import type { JWTPayload } from "hono/utils/jwt/types";
import type { Variables } from "../index.js";

export const getProfileMiddleware = async (
  c: Context<{ Variables: Variables }, never, {}>,
  next: Next
) => {
  const userId = c.req.param("user_id")!;

  const headerAuth = c.req.header("Authorization");
  let jwtToken = null;
  if (headerAuth) {
    const arr = headerAuth.split(" ");
    if (arr.length === 2) {
      jwtToken = arr[1];
    }
  }
  let levelAccess = -1;
  let payload: JWTPayload | undefined = undefined;
  if (!jwtToken) {
    levelAccess = 1;
  } else {
    try {
      payload = await verify(jwtToken, process.env.JWT_SECRET, "HS512");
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

  c.set("levelAccess", levelAccess);
  c.set("jwtPayload", payload);

  await next();
};
