import type { OpenAPIHono } from "@hono/zod-openapi";
import {
  getSelfRoute,
  getUsersConnectionReqRoute,
  getUsersConnectionRoute,
  getUsersRoute,
} from "../route/users.route.js";
import { usersService } from "../lib/container.js";
import { redis } from "../db/index.js";

export function getSelfController(route: OpenAPIHono) {
  route.openapi(getSelfRoute, async (c) => {
    const payload = c.get("jwtPayload");
    const data = await usersService.findById(payload.userId);

    if (data === undefined) {
      return c.json(
        {
          success: false,
          message: "Self data not found",
        },
        404
      );
    }

    return c.json(
      {
        success: true,
        message: "success get self data",
        body: {
          id: data.id,
          email: data.email,
          username: data.username,
          fullName: data.fullName,
          profilePhotoPath: data.profilePhotoPath,
        },
      },
      200
    );
  });
}

export function getUsersController(route: OpenAPIHono) {
  route.openapi(getUsersRoute, async (c) => {
    const { query } = c.req.valid("query");

    const cachedData = await redis.get(`users`);

    if (cachedData) {
      return c.json({ ...JSON.parse(cachedData) }, 200);
    }

    const data = await usersService.findByFilter(query || "");

    if (data === undefined) {
      return c.json(
        {
          success: false,
          message: "Failed get users data",
        },
        500
      );
    }

    const returnData = {
      success: true,
      message: "Success get users data",
      body: data,
    };

    await redis.set("users", JSON.stringify(returnData));

    return c.json(returnData, 200);
  });
}

export function getUsersConnectionController(route: OpenAPIHono) {
  route.openapi(getUsersConnectionRoute, async (c) => {
    const { user_id } = c.req.valid("param");

    if (!user_id) {
      return c.json(
        {
          success: false,
          message: "user id not given in url!!",
          error: {
            fieldErrors: {
              user_id: "user_id is required.",
            },
          },
        },
        400
      );
    }

    const data = await usersService.findByUserIdWithConnection(
      Number.parseInt(user_id)
    );

    if (data.type === 3) {
      return c.json(
        {
          success: false,
          message: data.error!,
        },
        500
      );
    } else if (data.type === 1) {
      return c.json(
        {
          success: false,
          message: data.error!,
        },
        404
      );
    }

    return c.json(
      {
        success: true,
        message: "Success get connection data",
        body: data.data!,
      },
      200
    );
  });
}

export function getConnectionReqController(route: OpenAPIHono) {
  route.openapi(getUsersConnectionReqRoute, async (c) => {
    // const { user_id } = c.req.valid("param");
    // if (!user_id) {
    //   return c.json(
    //     {
    //       success: false,
    //       message: "user id not given in url!!",
    //       error: {
    //         fieldErrors: {
    //           user_id: "user_id is required.",
    //         },
    //       },
    //     },
    //     400
    //   );
    // }

    const payload = c.get("jwtPayload");
    const user_id: number = payload.userId;

    const res = await usersService.findByUserIdWithConnectionReq(user_id);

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
        message: "Success get connection data",
        body: res.data!,
      },
      200
    );
  });
}
