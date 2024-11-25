import { and, count, eq, or } from "drizzle-orm";
import type { Database } from "../db/index.js";
import type { InsertConnReqSchema } from "../schema/connection.schema.js";
import { connectionRequest } from "../db/schema.js";

export class ConnectionRequestRepository {
  public constructor(private db: Database) {}

  public async create(data: InsertConnReqSchema) {
    try {
      return await this.db
        .insert(connectionRequest)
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

  public async findByTwoUserId(userId1: number, userId2: number) {
    try {
      return await this.db.query.connectionRequest.findFirst({
        where: and(
          eq(connectionRequest.fromId, userId1),
          eq(connectionRequest.toId, userId2)
        ),
      });
    } catch (error) {
      return undefined;
    }
  }

  public async findByUserIdWithUser(userId: number) {
    try {
      return await this.db.query.connectionRequest.findMany({
        where: or(
          eq(connectionRequest.fromId, userId),
          eq(connectionRequest.toId, userId)
        ),
        with: {
          user_fromId: true,
          user_toId: true,
        },
      });
    } catch (err) {
      return undefined;
    }
  }

  public async findByToUserIdWithUser(userId: number) {
    try {
      return await this.db.query.connectionRequest.findMany({
        where: eq(connectionRequest.toId, userId),
        with: {
          user_fromId: true,
        },
      });
    } catch (err) {
      return undefined;
    }
  }
}
