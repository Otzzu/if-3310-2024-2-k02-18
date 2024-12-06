import { and, asc, desc, eq, lt, or } from "drizzle-orm";
import type { Database } from "../db/index.js";
import { chat, users } from "../db/schema.js";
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
        )
        .returning();
    } catch (err) {
      return undefined;
    }
  }

  public async getUserWithLastChat(userId: number) {
    try {
      const res = await this.db.transaction(async (tx) => {
        const data1 = await tx
          .selectDistinct({ from_id: chat.fromId, to_id: chat.toId })
          .from(chat)
          .where(or(eq(chat.fromId, userId), eq(chat.toId, userId)));

        let data2 = data1.map((d) => {
          if (d.from_id === userId) {
            return d.to_id;
          } else {
            return d.from_id;
          }
        });
        data2 = [...new Set(data2)];
        const res = [];
        for (let id of data2) {
          const lastChat = await tx.query.chat.findMany({
            where: or(
              and(eq(chat.fromId, userId), eq(chat.toId, id)),
              and(eq(chat.fromId, id), eq(chat.toId, userId))
            ),
            orderBy: desc(chat.timestamp),
            limit: 1,
            with: {
              user_fromId: {
                columns: {
                  id: true,
                  fullName: true,
                  username: true,
                  profilePhotoPath: true,
                },
              },
              user_toId: {
                columns: {
                  id: true,
                  fullName: true,
                  username: true,
                  profilePhotoPath: true,
                },
              },
            },
          });

          if (lastChat.length === 1) {
            const { user_fromId, user_toId, ...restData } = lastChat[0];
            const dataUser =
              user_fromId.id === userId ? user_toId : user_fromId;
            res.push({ ...restData, user_data: dataUser });
          } else {
            tx.rollback();
          }
        }

        return res.sort(
          (a, b) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
      });

      return res;
    } catch (error) {
      return undefined;
    }
  }
}
