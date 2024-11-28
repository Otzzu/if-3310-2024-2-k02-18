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

  public async getByTwoId(
    fromId: number,
    toId: number,
    limit: number,
    cursor?: string
  ) {
    try {
      return await this.db.query.chat.findMany({
        where: and(
          or(
            and(eq(chat.fromId, fromId), eq(chat.toId, toId)),
            and(eq(chat.fromId, toId), eq(chat.toId, fromId))
          ),
          cursor ? lt(chat.timestamp, cursor) : undefined
        ),
        orderBy: desc(chat.timestamp),
        limit: limit,
      });
    } catch (err) {
      return undefined;
    }
  }
}
