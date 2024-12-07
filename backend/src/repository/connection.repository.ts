import { and, count, eq, or } from "drizzle-orm";
import type { Database } from "../db/index.js";
import { chat, connection } from "../db/schema.js";
import type { InsertConnReqSchema } from "../schema/connection.schema.js";

export class ConnectionRepository {
  public constructor(private db: Database) {}

  public async findByTwoUserId(userId1: number, userId2: number) {
    try {
      return await this.db.query.connection.findMany({
        where: or(
          and(eq(connection.fromId, userId1), eq(connection.toId, userId2)),
          and(eq(connection.fromId, userId2), eq(connection.toId, userId1))
        ),
      });
    } catch (err) {
      return undefined;
    }
  }

  public async findByUserIdWithUser(userId: number) {
    try {
      return await this.db.query.connection.findMany({
        where: eq(connection.fromId, userId),
        with: {
          user_fromId: true,
          user_toId: true,
        },
      });
    } catch (err) {
      return undefined;
    }
  }

  public async countByUserId(userId: number) {
    try {
      return await this.db
        .select({ count: count() })
        .from(connection)
        .where(eq(connection.fromId, userId))
        .then((d) => d[0].count);
    } catch (err) {
      return undefined;
    }
  }

  public async delete(fromId: number, toId: number) {
    try {
      await this.db.transaction(async (tx) => {
        await tx
          .delete(connection)
          .where(and(eq(connection.fromId, fromId), eq(connection.toId, toId)));

        await tx
          .delete(connection)
          .where(and(eq(connection.fromId, toId), eq(connection.toId, fromId)));

        await tx
          .delete(chat)
          .where(
            or(
              and(eq(chat.fromId, fromId), eq(chat.toId, toId)),
              and(eq(chat.fromId, toId), eq(chat.toId, fromId))
            )
          );
      });

      return true;
    } catch (err) {
      return false;
    }
  }

  public async create(data: InsertConnReqSchema) {
    try {
      return await this.db
        .insert(connection)
        .values({
          ...data,
          createdAt: new Date().toISOString(),
        })
        .returning()
        .then((d) => d[0]);
    } catch (err) {
      return undefined;
    }
  }
}
