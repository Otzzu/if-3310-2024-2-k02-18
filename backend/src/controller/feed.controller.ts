import type { OpenAPIHono } from "@hono/zod-openapi";
import {
  createFeedRoute,
  deleteFeedRoute,
  getFeedRoute,
  getFeedsRoute,
  updateFeedRoute,
} from "../route/feed.route.js";
import { feedService } from "../lib/container.js";
import { redis } from "../db/index.js";

export function createFeedController(route: OpenAPIHono) {
  route.openapi(createFeedRoute, async (c) => {
    const { content } = c.req.valid("json");
    const payload = c.get("jwtPayload");

    if (!content) {
      return c.json(
        {
          success: false,
          message: "Input data not valid!!",
          error: {
            fieldErrors: {
              content: "Content is required.",
            },
          },
        },
        400
      );
    }

    if (content.length > 280) {
      return c.json(
        {
          success: false,
          message: "Input data not valid!!",
          error: {
            fieldErrors: {
              content: "Content must be less than 280.",
            },
          },
        },
        400
      );
    }

    const newFeed = await feedService.create(content, payload.userId);

    if (newFeed.type !== 0) {
      if (newFeed.type === 2) {
        return c.json(
          {
            success: false,
            message: newFeed.error!,
          },
          401
        );
      } else {
        return c.json(
          {
            success: false,
            message: newFeed.error!,
          },
          500
        );
      }
    }

    const keys = await redis.keys(`feeds/${payload.userId}/*`);
    if (keys.length > 0) await redis.del([...keys]);

    const keys2 = await redis.keys(`profile/${payload.userId}/*`);
    if (keys2.length > 0) await redis.del([...keys2]);

    return c.json(
      {
        success: true,
        message: "Create feed successfull",
        body: newFeed.data!,
      },
      200
    );
  });
}

export function updateFeedController(route: OpenAPIHono) {
  route.openapi(updateFeedRoute, async (c) => {
    const { post_id } = c.req.valid("param");
    const payload = c.get("jwtPayload");

    if (!post_id) {
      return c.json(
        {
          success: false,
          message: "Post id not given in url!!",
          error: {
            fieldErrors: {
              post_id: "post_id is required.",
            },
          },
        },
        400
      );
    }

    const { content } = c.req.valid("json");

    if (!content) {
      return c.json(
        {
          success: false,
          message: "Input data not valid!!",
          error: {
            fieldErrors: {
              content: "Content is required.",
            },
          },
        },
        400
      );
    }

    if (content.length > 280) {
      return c.json(
        {
          success: false,
          message: "Input data not valid!!",
          error: {
            fieldErrors: {
              content: "Content must be less than 280.",
            },
          },
        },
        400
      );
    }

    const newFeed = await feedService.update(
      content,
      payload.userId,
      Number.parseInt(post_id)
    );
    if (newFeed.type !== 0) {
      if (newFeed.type === 1) {
        return c.json(
          {
            success: false,
            message: newFeed.error!,
          },
          404
        );
      } else if (newFeed.type === 2) {
        return c.json(
          {
            success: false,
            message: newFeed.error!,
          },
          401
        );
      } else {
        return c.json(
          {
            success: false,
            message: newFeed.error!,
          },
          500
        );
      }
    }

    const keys = await redis.keys(`feeds/${payload.userId}/*`);
    if (keys.length > 0)  await redis.del([`feed/${post_id}`, ...keys]);

    const keys2 = await redis.keys(`profile/${payload.userId}/*`);
    if (keys2.length > 0)  await redis.del([...keys2]);

    return c.json(
      {
        success: true,
        message: "Update feed successfull",
        body: newFeed.data!,
      },
      200
    );
  });
}

export function deleteFeedController(route: OpenAPIHono) {
  route.openapi(deleteFeedRoute, async (c) => {
    const { post_id } = c.req.valid("param");

    if (!post_id) {
      return c.json(
        {
          success: false,
          message: "Post id not given in url!!",
          error: {
            fieldErrors: {
              post_id: "post_id is required.",
            },
          },
        },
        400
      );
    }
    const payload = c.get("jwtPayload");

    const deletedFeed = await feedService.delete(
      Number.parseInt(post_id),
      payload.userId
    );
    if (deletedFeed.type !== 0) {
      if (deletedFeed.type === 1) {
        return c.json(
          {
            success: false,
            message: deletedFeed.error!,
          },
          404
        );
      } else if (deletedFeed.type === 2) {
        return c.json(
          {
            success: false,
            message: deletedFeed.error!,
          },
          401
        );
      } else {
        return c.json(
          {
            success: false,
            message: deletedFeed.error!,
          },
          500
        );
      }
    }

    const keys = await redis.keys(`feeds/${payload.userId}/*`);
    if (keys.length > 0)  await redis.del([`feed/${post_id}`, ...keys]);

    const keys2 = await redis.keys(`profile/${payload.userId}/*`);
    if (keys2.length > 0)  await redis.del([...keys2]);

    return c.json(
      {
        success: true,
        message: "Delete feed successfull",
        body: deletedFeed.data!,
      },
      200
    );
  });
}

export function getFeedController(route: OpenAPIHono) {
  route.openapi(getFeedRoute, async (c) => {
    const { post_id } = c.req.valid("param");

    if (!post_id) {
      return c.json(
        {
          success: false,
          message: "Post id not given in url!!",
          error: {
            fieldErrors: {
              post_id: "post_id is required.",
            },
          },
        },
        400
      );
    }

    const cachedData = await redis.get(`feed/${post_id}`);

    if (cachedData) {
      return c.json({ ...JSON.parse(cachedData) }, 200);
    }

    const data = await feedService.getByIdWithUser(Number.parseInt(post_id));
    if (data.type !== 0) {
      if (data.type === 1) {
        return c.json(
          {
            success: false,
            message: data.error!,
          },
          404
        );
      }
    }

    const { user, ...resData } = data.data!;
    const returnData = {
      success: true,
      message: "Get feed successfull",
      body: {
        ...resData,
        userEmail: user.email,
        userFullName: user.fullName,
        userProfile: user.profilePhotoPath,
        userUsername: user.username,
      },
    };

    await redis.set(`feed/${post_id}`, JSON.stringify(returnData));

    return c.json(returnData, 200);
  });
}

export function getFeedsController(route: OpenAPIHono) {
  route.openapi(getFeedsRoute, async (c) => {
    const { limit, cursor } = c.req.valid("query");
    const payload = c.get("jwtPayload");

    if (!limit) {
      if (!limit) {
        return c.json(
          {
            success: false,
            message: "Query limit not given in url!!",
            error: {
              fieldErrors: {
                limit: "limit is required.",
              },
            },
          },
          400
        );
      }
    }

    const cachedData = await redis.get(
      `feeds/${payload.userId}/${limit}/${cursor}`
    );

    if (cachedData) {
      // console.log("tes");
      return c.json({ ...JSON.parse(cachedData) }, 200);
    }

    const feeds = await feedService.getByUserIdAndConnection(
      payload.userId,
      Number.parseInt(limit),
      cursor ? Number.parseInt(cursor) : null
    );

    if (feeds === undefined) {
      return c.json(
        {
          success: false,
          message: "Error get feed!!",
        },
        500
      );
    }

    const returnData = {
      success: true,
      message: "Get feed successfull",
      body: {
        data: feeds,
        cursor:
          feeds.length === Number.parseInt(limit)
            ? feeds[feeds.length - 1].id!
            : null,
      },
    };

    await redis.set(
      `feeds/${payload.userId}/${limit}/${cursor}`,
      JSON.stringify(returnData)
    );

    return c.json(returnData, 200);
  });
}
