import { sendNotificationToAll } from "../lib/push.js";
import type { ConnectionRepository } from "../repository/connection.repository.js";
import type { FeedRepository } from "../repository/feed.repository.js";
import type { PushRepository } from "../repository/push.repository.js";
import type { UsersRepository } from "../repository/users.repository.js";

export class FeedService {
  public constructor(
    private feedRepo: FeedRepository,
    private connRepo: ConnectionRepository,
    private pushRepo: PushRepository,
    private userRepo: UsersRepository
  ) {}

  public async create(content: string, userId: number) {
    const userExist = await this.userRepo.findById(userId);

    if (!userExist) {
      return {
        type: 2,
        error: "Invalid user",
      };
    }
    const res = await this.feedRepo.create({
      userId,
      content,
    });

    if (res === undefined) {
      return {
        type: 3,
        error: "Error create feed",
      };
    }

    const conn = await this.connRepo.findByUserIdWithUser(userId);

    if (conn) {
      const userIdArr = conn.map((c) => {
        if (c.fromId === userId) {
          return c.toId;
        }
        if (c.toId === userId) {
          return c.fromId;
        }
        return 0;
      });

      const pushSubs = await this.pushRepo.getPushSubscriptionsByUsers(
        userIdArr
      );
      try {
        await sendNotificationToAll(pushSubs, {
          title: "New Post!!",
          options: {
            body: `User ${userExist.fullName} has a new post.`,
            timestamp: Date.now(),
            url: `/feed/${res.id}`,
          },
        }).then(async (results) => {
          await this.pushRepo.removeFailedPushSubscriptions(results);
        });
      } catch (error) {
        console.log("Send notification err: ", error);
      }
    }

    return {
      type: 0,
      data: res,
    };
  }

  public async update(content: string, userId: number, feedId: number) {
    const exist = await this.feedRepo.findById(feedId);

    if (!exist) {
      return {
        type: 1,
        error: "Feed not found",
      };
    }

    if (exist.userId !== userId) {
      return {
        type: 2,
        error: "Unauthorized, this feed is not yours",
      };
    }
    const updatedData = await this.feedRepo.update(
      {
        content,
      },
      feedId
    );

    if (!updatedData) {
      return {
        type: 3,
        error: "Failed update feed",
      };
    }

    return {
      type: 0,
      data: updatedData,
    };
  }

  public async delete(feedId: number, userId: number) {
    const exist = await this.feedRepo.findById(feedId);

    if (!exist) {
      return {
        type: 1,
        error: "Feed not found",
      };
    }

    if (exist.userId !== userId) {
      return {
        type: 2,
        error: "Unauthorized, this feed is not yours",
      };
    }

    const deletedData = await this.feedRepo.delete(feedId);

    if (!deletedData) {
      return {
        type: 3,
        error: "Failed delete feed",
      };
    }

    return {
      type: 0,
      data: deletedData,
    };
  }

  public async getByIdWithUser(id: number) {
    const res = await this.feedRepo.findByWithUser(id);
    if (res === undefined) {
      return {
        type: 1,
        error: "Feed not found",
      };
    }

    return {
      type: 0,
      data: res,
    };
  }

  public async getByUserIdAndConnection(
    userId: number,
    limit: number,
    cursor: number | null
  ) {
    return await this.feedRepo.getByUserIdAndConnection(userId, limit, cursor);
  }
}
