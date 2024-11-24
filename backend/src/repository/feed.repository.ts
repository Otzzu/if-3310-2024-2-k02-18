import { eq } from "drizzle-orm";
import type { Database } from "../db/index.js";
import { feed } from "../db/schema.js";
import type {
  InsertFeedSchema,
  UpdateFeedSchema,
} from "../schema/feed.schema.js";

export class FeedRepository {
  public constructor(private db: Database) {}

  public async create(newFeed: InsertFeedSchema) {
    try {
      return await this.db
        .insert(feed)
        .values({
          userId: newFeed.userId,
          content: newFeed.content,
          updatedAt: new Date().toISOString(),
        })
        .returning()
        .then((d) => d[0]);
    } catch (err) {
      return undefined;
    }
  }

  public async update(newFeed: UpdateFeedSchema, feedId: number) {
    try {
      return await this.db
        .update(feed)
        .set({
          content: newFeed.content,
          updatedAt: new Date().toISOString(),
        })
        .where(eq(feed.id, feedId))
        .returning()
        .then((d) => d[0]);
    } catch (err) {
      return undefined;
    }
  }
  public async findById(id: number) {
    return await this.db.query.feed.findFirst({
      where: eq(feed.id, id),
    });
  }

  public async delete(feedId: number) {
    try {
      return await this.db
        .delete(feed)
        .where(eq(feed.id, feedId))
        .returning()
        .then((d) => d[0]);
    } catch (err) {
      return undefined;
    }
  }
}
