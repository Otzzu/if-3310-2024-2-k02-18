import { and, asc, desc, eq, lt, or } from "drizzle-orm";
import type { Database } from "../db/index.js";
import { chat } from "../db/schema.js";
import type { ChatInsertSchema } from "../schema/chat.schema.js";

export class ChatRepository {
  public constructor(private db: Database) {}

  public async create(data: ChatInsertSchema) {
    try {
      return await this.db
        .insert(chat)
        .values({ ...data })
        .returning()
        .then((d) => d[0]);
    } catch (err) {
      return undefined;
    }
  }

  public async getByTwoId(fromId: number, toId: number) {
    try {
      return await this.db.query.chat.findMany({
        where: or(
          and(eq(chat.fromId, fromId), eq(chat.toId, toId)),
          and(eq(chat.fromId, toId), eq(chat.toId, fromId))
        ),
        orderBy: desc(chat.timestamp),
      });
    } catch (err) {
      return undefined;
    }
  }

  public async delete(userId1: number, userId2: number) {
    try {
      return await this.db
        .delete(chat)
        .where(
          or(
            and(eq(chat.fromId, userId1), eq(chat.toId, userId2)),
            and(eq(chat.fromId, userId2), eq(chat.toId, userId1))
          )
        ).returning();
    } catch (err) {
      return undefined;
    }
  }
}
