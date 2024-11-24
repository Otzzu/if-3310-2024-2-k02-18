import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import {
  ParamsProfileSchema,
  UpdateProfileReqSchema,
  UpdateProfileResSchema,
} from "../schema/profile.schema.js";
import { ErrResSchema } from "../schema/default.schema.js";
import {
  getProfileController,
  updateProfileController,
} from "../controller/profile.controller.js";

export const profileRoute = createRoute({
  method: "get",
  path: "/{user_id}",
  tags: ["profile"],
  request: {
    params: ParamsProfileSchema,
  },
  security: [
    {
      Bearer: [],
    },
  ],
  responses: {
    200: {
      description: "Login successful",
      content: {
        "application/json": {
          schema: {},
          example: {
            success: true,
            message: "Login successful",
            body: {
              token:
                "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJqb2huX2RvZSIsImVtYWlsIjoiam9obi5kb2VAZXhhbXBsZS5jb20iLCJpYXQiOjE2NzQ0MDMwNjAsImV4cCI6MTY3NDQwNjY2MH0.7XPrR-JXa8OVhFbHI5P_AplrNQax9qrqDnWf8v9M_sI",
            },
          },
        },
      },
    },
    400: {
      description: "Invalid credentials",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "Invalid credentials.",
          },
        },
      },
    },
    401: {
      description: "Identifer or password empty",
      content: {
        "application/json": {
          schema: {},
          example: {
            success: false,
            message: "Login failed!!",
            error: {
              fieldsError: {
                identifier: "Identifier is required",
                password: "Password is required",
              },
            },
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
      description: "Input url not valid",
      content: {
        "application/json": {
          schema: ErrResSchema,
          example: {
            success: false,
            message: "user_id not add in url!!",
            error: {
              fieldsError: {
                user_id: "User id is required",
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

export function profileRouter() {
  const profileRoute = new OpenAPIHono();

  getProfileController(profileRoute);
  updateProfileController(profileRoute);

  return profileRoute;
}
