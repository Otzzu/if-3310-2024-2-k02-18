import "dotenv/config";
import type { UsersRepository } from "../repository/users.repository.js";
import { put, del } from "@vercel/blob";
import type { ConnectionRepository } from "../repository/connection.repository.js";

export class ProfileService {
  public constructor(
    private userRepo: UsersRepository,
    private connectionRepo: ConnectionRepository
  ) {}

  public async update(
    name: string,
    username: string,
    // description: string,
    // email: string,
    workHistory: string,
    skills: string,
    profilePhoto: string | File,
    userId: number
  ) {
    const exist = await this.userRepo.findById(userId);

    if (!exist) {
      return {
        type: 1,
        error: "User not found",
      };
    }

    let urlPhoto = "";
    if (profilePhoto instanceof File) {
      const fileName =
        crypto.randomUUID().replace("-", "") + "-" + profilePhoto.name;
      const { url } = await put(`image/${fileName}`, profilePhoto, {
        access: "public",
      });
      urlPhoto = url;
    } else {
      urlPhoto = profilePhoto as string;
    }

    // if (profilePhoto !== null) {
    //   const fileName =
    //     crypto.randomUUID().replace("-", "") + "-" + profilePhoto.name;
    //   const { url } = await put(`image/${fileName}`, profilePhoto, {
    //     access: "public",
    //   });
    //   urlPhoto = url;
    // }

    const updatedUser = await this.userRepo.update(userId, {
      profilePhotoPath: urlPhoto,
      workHistory,
      skills,
      fullName: name,
      username,
    });

    if (!updatedUser) {
      return {
        type: 3,
        error: "Failed update user",
      };
    }

    if (exist.profilePhotoPath.length > 0 && profilePhoto instanceof File) {
      await del(exist.profilePhotoPath);
    }

    // if (exist.profilePhotoPath.length > 0 && profilePhoto !== null) {
    //   await del(exist.profilePhotoPath);
    // }

    if (
      exist.profilePhotoPath.length > 0 &&
      (profilePhoto === "" || profilePhoto === null)
    ) {
      await del(exist.profilePhotoPath);
    }

    const { passwordHash, ...returnUser } = updatedUser;
    return {
      type: 0,
      data: returnUser,
    };
  }

  public async getWithLevelAccess(levelAccess: number, userId: number) {
    const exist = await this.userRepo.findById(userId);

    if (!exist) {
      return {
        type: 1,
        error: "User not found",
      };
    }
    const access = {
      username: true,
      email: false,
      fullName: true,
      workHistory: true,
      skills: true,
      profilePhotoPath: true,

      feed: false,
      passwordHash: false,
    };

    // if (levelAccess >= 1) {
    //   access.fullName = true;
    //   access.profilePhotoPath = true;
    // }

    if (levelAccess >= 2) {
      access.feed = true;
    }

    // if (levelAccess >= 3) {
    //   access.skills = true;
    //   access.feed = true;
    // }

    // if (levelAccess >= 4) {
    //   access.username = true;
    //   access.email = true;
    // }

    // console.log(access, levelAccess);

    const data = await this.userRepo.getWithLevelAccess(access, userId);

    const dataCount = await this.connectionRepo.countByUserId(userId);
    console.log(data, dataCount)

    if (!data || dataCount === undefined) {
      return {
        type: 3,
        error: "Error get profile data",
      };
    }

    // const { connections_fromId, ...restData } = data;

    return {
      type: 0,
      data: { ...data, connection_count: dataCount },
    };
  }
}
