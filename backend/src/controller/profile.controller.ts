import type { OpenAPIHono } from "@hono/zod-openapi";
import { profileRoute, updateProfileRoute } from "../route/profile.route.js";
import { profileService } from "../lib/container.js";
import type { Variables } from "../index.js";

export function getProfileController(
  route: OpenAPIHono<{ Variables: Variables }>
) {
  route.openapi(profileRoute, async (c) => {
    const levelAccess = c.get("levelAccess");
    const { user_id } = c.req.valid("param");

    if (!user_id) {
      return c.json(
        {
          success: false,
          message: "Post id not given in url!!",
          error: {
            fieldsError: {
              user_id: "user_id is required.",
            },
          },
        },
        400
      );
    }

    const data = await profileService.getWithLevelAccess(
      levelAccess,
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

    const resData: {
      id: number;
      username?: string;
      email?: string;
      fullName?: string | null;
      workHistory?: string | null;
      skills?: string | null;
      profilePhotoPath?: string;
      connection_count: number;
      feeds: {
        content: string;
        id: number;
        createdAt: string;
        updatedAt: string;
        userId: number;
      }[];
      createdAt: string;
      updatedAt: string;
    } = data.data!;

    return c.json(
      {
        success: true,
        message: "Get profile data successfull",
        body: {
          id: resData.id,
          username: resData.username,
          email: resData.email,
          fullName: resData.fullName,
          work_history: resData.workHistory,
          skills: resData.skills,
          connection_count: resData.connection_count,
          profile_photo: resData.profilePhotoPath,
          relevant_posts: resData.feeds,
        },
      },
      200
    );
  });
}

export function updateProfileController(route: OpenAPIHono) {
  route.openapi(updateProfileRoute, async (c) => {
    const { user_id } = c.req.valid("param");
    const payload = c.get("jwtPayload");
    if (!user_id) {
      return c.json(
        {
          success: false,
          message: "User id not given in url!!",
          error: {
            fieldsError: {
              user_id: "user_id is required.",
            },
          },
        },
        400
      );
    }

    // console.log(payload.userId, Number.parseInt(user_id))
    if (payload.userId !== Number.parseInt(user_id)) {
      return c.json(
        {
          success: false,
          message: "Unauthorized, this profile not yours!!",
        },
        401
      );
    }
    const body = await c.req.parseBody();
    if (
      !body["name"] &&
      !body["username"] &&
      !body["profile_photo"] &&
      !body["work_history"] &&
      !body["skills"]
      // !body["description"]
      // !body["email"]
    ) {
      return c.json(
        {
          success: false,
          message: "No data send to the body, no data need to update",
        },
        400
      );
    }

    const allowedFileType: string[] = ["image/jpg", "image/png", "image/jpeg"];

    if (body["profile_photo"] instanceof File) {
      const file: File = body["profile_photo"]!;
      if (!allowedFileType.includes(file.type)) {
        return c.json(
          {
            success: false,
            message: "Input data invalid",
            errot: {
              fieldsError: {
                profile_photo: "File type is not allowed (jpg, png, jpeg)",
              },
            },
          },
          400
        );
      }

      if (file.size >= 5 * 1024 * 1024) {
        return c.json(
          {
            success: false,
            message: "Input data invalid",
            errot: {
              fieldsError: {
                profile_photo: "File to big, file must less than 5MB",
              },
            },
          },
          400
        );
      }
    }

    const res = await profileService.update(
      body["name"] as string,
      body["username"] as string,
      // body["description"] as string,
      // body["email"] as string,
      body["work_history"] as string,
      body["skills"] as string,
      body["profile_photo"],
      Number.parseInt(user_id)
    );

    if (res.type !== 0) {
      if (res.type === 1) {
        return c.json(
          {
            success: false,
            message: res.error!,
          },
          404
        );
      } else {
        return c.json(
          {
            success: false,
            message: res.error!,
          },
          500
        );
      }
    }
    return c.json(
      {
        success: true,
        message: "Update profile sucessfull",
        body: res.data!,
      },
      200
    );
  });
}
