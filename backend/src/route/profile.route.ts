import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import {
  GetProfileResSchema,
  ParamsProfileSchema,
  UpdateProfileReqSchema,
  UpdateProfileResSchema,
} from "../schema/profile.schema.js";
import { ErrResSchema } from "../schema/default.schema.js";
import {
  getProfileController,
  updateProfileController,
} from "../controller/profile.controller.js";
import { getProfileMiddleware } from "../middleware/profile.middleware.js";
import type { Variables } from "../index.js";

export const profileRoute = createRoute({
  method: "get",
  path: "/{user_id}",
  tags: ["profile"],
  operationId: "getProfile",
  request: {
    params: ParamsProfileSchema,
  },
  // security: [
  //   {
  //     CookieAuth: [],
  //   },
  // ],
  responses: {
    200: {
      description: "Login successful",
      content: {
        "application/json": {
          schema: GetProfileResSchema,
          examples: {
            "4": {
              success: true,
              message: "Login successful",
              body: {
                username: "johndoe",
                fullName: "John Doe",
                work_history:
                  "Software Engineer at Company A; Senior Developer at Company B",
                skills: "JavaScript, React, Node.js",
                connection_count: 150,
                profile_photo: "/images/profiles/johndoe.jpg",
                relevant_posts: [
                  {
                    content: "This is my first post!",
                    id: 1,
                    createdAt: "2023-11-23T14:35:42.123Z",
                    updatedAt: "2023-11-23T14:40:00.000Z",
                    userId: 1,
                  },
                  {
                    content: "Loving my journey as a developer.",
                    id: 2,
                    createdAt: "2023-11-23T15:00:00.000Z",
                    updatedAt: "2023-11-23T15:10:00.000Z",
                    userId: 1,
                  },
                ],
              },
            },
            "3": {
              success: true,
              message: "Login successful",
              body: {
                name: "John Doe",
                work_history:
                  "Software Engineer at Company A; Senior Developer at Company B",
                connection_count: 150,
                profile_photo: "/images/profiles/johndoe.jpg",
              },
            },
            "2": {
              success: true,
              message: "Login successful",
              body: {
                name: "John Doe",
                connection_count: 150,
                profile_photo: "/images/profiles/johndoe.jpg",
              },
            },
          },
        },
      },
    },
    400: {
      description: "Invalid input data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Post id not given in url!!",
            error: {
              fieldErrors: {
                user_id: "user_id is required.",
              },
            },
          },
        },
      },
    },
    401: {
      description: "Unauthorized invalid jwt",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Unautorized!!",
          },
        },
      },
    },
    404: {
      description: "User not found",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "User not found",
          },
        },
      },
    },
    500: {
      description: "Failed get profile data",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Error get profile data",
          },
        },
      },
    },
  },
});

export const updateProfileRoute = createRoute({
  method: "put",
  path: "/{user_id}",
  tags: ["profile"],
  operationId: "updateProfile",
  request: {
    body: {
      content: {
        "multipart/form-data": {
          schema: UpdateProfileReqSchema,
        },
      },
    },
    params: ParamsProfileSchema,
  },
  responses: {
    200: {
      description: "Update profile successfull",
      content: {
        "application/json": {
          schema: UpdateProfileResSchema,
          example: {
            success: true,
            message: "Update profile succesfull.",
            body: {
              data: {
                id: 1,
                username: "john_doe",
                email: "john.doe@example.com",
                fullName: "John Doe",
                workHistory: "Worked at Company A for 3 years.",
                skills: "JavaScript, React, Node.js",
                profilePhotoPath: "/images/profiles/john_doe.jpg",
                createdAt: "2023-11-23T14:35:42.123Z",
                updatedAt: "2023-11-23T14:45:00.000Z",
              },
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
            message: "Input data invalid",
            errot: {
              fieldErrors: {
                profile_photo: "File type is not allowed (jpg, png, jpeg)",
              },
            },
          },
        },
      },
    },
    401: {
      description:
        "Cannot update profile for unauthorized user or trying to update a profile that doesn't belong to him/her",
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
      description: "No user found with the id given",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "User not found!!",
          },
        },
      },
    },
    500: {
      description: "Failed update profile",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Error updated profile!!",
          },
        },
      },
    },
  },
});

export function getProfileRouter() {
  const profileRoute = new OpenAPIHono<{ Variables: Variables }>();

  profileRoute.get("/:user_id/*", getProfileMiddleware);

  getProfileController(profileRoute);

  return profileRoute;
}

export function updateProfileRouter() {
  const profileRoute = new OpenAPIHono();

  updateProfileController(profileRoute);

  return profileRoute;
}
