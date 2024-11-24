import type { FeedRepository } from "../repository/feed.repository.js";

export class FeedService {
  public constructor(private feedRepo: FeedRepository) {}

  public async create(content: string, userId: number) {
    return await this.feedRepo.create({
      userId,
      content,
    });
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

  public async getByUserIdAndConnection(
    userId: number,
    limit: number,
    cursor: number | null
  ) {
    return await this.feedRepo.getByUserIdAndConnection(userId, limit, cursor);
  }
}
