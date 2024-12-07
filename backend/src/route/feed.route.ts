import { createRoute, OpenAPIHono } from "@hono/zod-openapi";
import {
  FeedReqSchema,
  FeedResSchema,
  GetFeedParamsSchema,
  GetFeedResSchema,
  GetFeedsParamsSchema,
  GetFeedsResSchema,
  UpdateFeedParamsSchema,
} from "../schema/feed.schema.js";
import { ErrResSchema } from "../schema/default.schema.js";
import {
  createFeedController,
  deleteFeedController,
  getFeedController,
  getFeedsController,
  updateFeedController,
} from "../controller/feed.controller.js";

export const createFeedRoute = createRoute({
  method: "post",
  path: "/",
  tags: ["feed"],
  operationId: "createFeed",
  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    body: {
      content: {
        "application/json": {
          schema: FeedReqSchema,
          example: {
            content: "Ini contoh",
          },
        },
      },
    },
  },
  responses: {
    200: {
      description: "Create feed successfull",
      content: {
        "application/json": {
          schema: FeedResSchema,
          example: {
            success: true,
            message: "Create feed succesfull.",
            body: {
              id: 1,
              content: "ini contoh",
              createdAt: "2023-11-23T14:35:42.123Z",
              updatedAt: "2023-11-23T14:35:42.123Z",
              userId: 2,
            },
          },
        },
      },
    },
    400: {
      description: "Input data not valid",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Input data not valid!!",
            error: {
              fieldErrors: {
                content: "Content must be less than 230",
              },
            },
          },
        },
      },
    },
    401: {
      description: "Cannot create feed for unauthorized user",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Unauthorized!!",
          },
        },
      },
    },
    500: {
      description: "Failed create feed",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Error created feed!!",
          },
        },
      },
    },
  },
});

export const updateFeedRoute = createRoute({
  method: "put",
  path: "/{post_id}",
  tags: ["feed"],
  operationId: "updateFeed",

  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    body: {
      content: {
        "application/json": {
          schema: FeedReqSchema,
          example: {
            content: "Ini contoh",
          },
        },
      },
    },
    params: UpdateFeedParamsSchema,
  },
  responses: {
    200: {
      description: "Update feed successfull",
      content: {
        "application/json": {
          schema: FeedResSchema,
          example: {
            success: true,
            message: "Update feed succesfull.",
            body: {
              id: 1,
              content: "ini contoh",
              createdAt: "2023-11-23T14:35:42.123Z",
              updatedAt: "2023-11-23T14:35:42.123Z",
              userId: 2,
            },
          },
        },
      },
    },
    400: {
      description: "Input data not valid",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Input data not valid!!",
            error: {
              fieldErrors: {
                content: "Content must be less than 230",
              },
            },
          },
        },
      },
    },
    401: {
      description:
        "Cannot update feed for unauthorized user or trying to update a feed that doesn't belong to him/her",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Unauthorized!!",
          },
        },
      },
    },
    404: {
      description: "No feed found with the id given",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Feed not found!!",
          },
        },
      },
    },
    500: {
      description: "Failed update feed",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Error updated feed!!",
          },
        },
      },
    },
  },
});

export const deleteFeedRoute = createRoute({
  method: "delete",
  path: "/{post_id}",
  tags: ["feed"],
  operationId: "deleteFeed",

  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    params: UpdateFeedParamsSchema,
  },
  responses: {
    200: {
      description: "Delete feed successfull",
      content: {
        "application/json": {
          schema: FeedResSchema,
          example: {
            success: true,
            message: "Delete feed succesfull.",
            body: {
              id: 1,
              content: "ini contoh",
              createdAt: "2023-11-23T14:35:42.123Z",
              updatedAt: "2023-11-23T14:35:42.123Z",
              userId: 2,
            },
          },
        },
      },
    },
    400: {
      description: "Input url not valid",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Post id not given in url!!",
            error: {
              fieldErrors: {
                post_id: "post_id is required",
              },
            },
          },
        },
      },
    },
    401: {
      description:
        "Cannot update feed for unauthorized user or trying to update a feed that doesn't belong to him",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Unauthorized!!",
          },
        },
      },
    },
    404: {
      description: "No feed found with the id given",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Feed not found!!",
          },
        },
      },
    },
    500: {
      description: "Failed update feed",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Error deleted feed!!",
          },
        },
      },
    },
  },
});

export const getFeedsRoute = createRoute({
  method: "get",
  path: "/",
  tags: ["feed"],
  operationId: "getFeeds",

  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    query: GetFeedsParamsSchema,
  },
  responses: {
    200: {
      description: "Get feed successfull",
      content: {
        "application/json": {
          schema: GetFeedsResSchema,
          example: {
            success: true,
            message: "Get feed succesfull.",
            body: {
              data: [
                {
                  id: 5,
                  content: "ini contoh",
                  createdAt: "2023-11-23T14:35:42.123Z",
                  updatedAt: "2023-11-23T14:35:42.123Z",
                  userId: 2,
                  userFullName: "Mesach",
                  userUsername: "Otzzu",
                  userEmail: "tes@gmail.com",
                  userProfile: "",
                },
                {
                  id: 4,
                  content: "ini contoh 2",
                  createdAt: "2023-11-23T14:35:42.123Z",
                  updatedAt: "2023-11-23T14:35:42.123Z",
                  userId: 2,
                  userFullName: "Mesach",
                  userUsername: "Otzzu",
                  userEmail: "tes@gmail.com",
                  userProfile: "",
                },
              ],
              cursor: 4,
            },
          },
        },
      },
    },
    400: {
      description: "Input url not valid",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "query param not given!!",
            error: {
              fieldErrors: {
                limit: "limit is required",
              },
            },
          },
        },
      },
    },
    401: {
      description: "Unauthorized",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Unauthorized!!",
          },
        },
      },
    },

    500: {
      description: "Failed get feed",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Error get feed!!",
          },
        },
      },
    },
  },
});

export const getFeedRoute = createRoute({
  method: "get",
  path: "/{post_id}",
  tags: ["feed"],
  operationId: "getFeed",
  security: [
    {
      CookieAuth: [],
    },
  ],
  request: {
    params: GetFeedParamsSchema,
  },
  responses: {
    200: {
      description: "Get feed successfull",
      content: {
        "application/json": {
          schema: GetFeedResSchema,
          example: {
            success: true,
            message: "Get feed succesfull.",
            body: {
              id: 5,
              content: "ini contoh",
              createdAt: "2023-11-23T14:35:42.123Z",
              updatedAt: "2023-11-23T14:35:42.123Z",
              userId: 2,
              userFullName: "Mesach",
              userUsername: "Otzzu",
              userEmail: "tes@gmail.com",
              userProfile: "",
            },
          },
        },
      },
    },
    400: {
      description: "Input url not valid",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "post_id not given!!",
            error: {
              fieldErrors: {
                post_id: "post_id is required",
              },
            },
          },
        },
      },
    },
    401: {
      description: "Unauthorized",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Unauthorized!!",
          },
        },
      },
    },

    404: {
      description: "Feed not found",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Feed not found!!",
          },
        },
      },
    },
  },
});

export function feedRouter() {
  const feedRoute = new OpenAPIHono();

  createFeedController(feedRoute);
  updateFeedController(feedRoute);
  deleteFeedController(feedRoute);
  getFeedsController(feedRoute);
  getFeedController(feedRoute);
  return feedRoute;
}
