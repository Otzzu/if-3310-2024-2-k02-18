import {
  aliasedTable,
  and,
  desc,
  eq,
  getTableColumns,
  lt,
  or,
  sql,
} from "drizzle-orm";
import type { Database } from "../db/index.js";
import { connection, feed, users } from "../db/schema.js";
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
  public async findByWithUser(id: number) {
    return await this.db.query.feed.findFirst({
      where: eq(feed.id, id),
      with: {
        user: true,
      },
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

  public async getByUserIdAndConnection(
    userId: number,
    limit: number = 10,
    cursor: number | null = null
  ) {
    try {
      const c1 = aliasedTable(connection, "c1");
      const c2 = aliasedTable(connection, "c2");
      return await this.db
        .select({
          ...getTableColumns(feed),
          userEmail: users.email,
          userFullName: users.fullName,
          userProfile: users.profilePhotoPath,
          userUsername: users.username,
        })
        .from(feed)
        .fullJoin(users, eq(users.id, feed.userId))
        .leftJoin(c1, and(eq(feed.userId, c1.fromId), eq(c1.toId, userId)))
        .leftJoin(c2, and(eq(feed.userId, c2.toId), eq(c2.fromId, userId)))
        .where(
          and(
            or(
              eq(feed.userId, userId),
              eq(c1.toId, userId),
              eq(c2.fromId, userId)
            ),
            cursor !== null ? lt(feed.id, cursor) : undefined
          )
        )
        .orderBy(desc(feed.createdAt))
        .limit(limit);
    } catch (err) {
      return undefined;
    }
  }
}
