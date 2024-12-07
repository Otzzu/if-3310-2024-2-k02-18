import { pushSubscriptions } from "./../db/schema.js";
import { eq, inArray, isNotNull, type InferInsertModel } from "drizzle-orm";
import type { Database } from "../db/index.js";
import type { sendNotificationToAll } from "../lib/push.js";

export class PushRepository {
  public constructor(private db: Database) {}

  public async createOrUpdate(
    data: Omit<InferInsertModel<typeof pushSubscriptions>, "createdAt">
  ) {
    // console.log("halo");
    return await this.db
      .insert(pushSubscriptions)
      .values(data)
      .onConflictDoUpdate({
        set: data,
        target: [pushSubscriptions.endpoint],
      })
      .returning()
      .then((d) => d[0]);
  }

  public async putLogout(data: { endpoint: string }) {
    return await this.db
      .update(pushSubscriptions)
      .set({
        userId: null,
      })
      .where(eq(pushSubscriptions.endpoint, data.endpoint))
      .returning()
      .then((d) => d[0]);
  }

  public async getAllPushSubscriptions() {
    return await this.db.query.pushSubscriptions.findMany({
      where: isNotNull(pushSubscriptions.userId),
    });
  }

  public async getPushSubscriptionsByUser(userId: number) {
    return await this.db.query.pushSubscriptions.findMany({
      where: eq(pushSubscriptions.userId, userId),
    });
  }

  public async getPushSubscriptionsByUsers(userId: number[]) {
    return await this.db.query.pushSubscriptions.findMany({
      where: inArray(pushSubscriptions.userId, userId),
    });
  }

  public async removeFailedPushSubscriptions(
    results: Awaited<ReturnType<typeof sendNotificationToAll>>
  ) {
    const failedSubscriptions: string[] = [];
    for (const result of results) {
      if (
        result.status === "fulfilled" &&
        !result.value.success &&
        result.value.error.statusCode === 410
      ) {
        failedSubscriptions.push(result.value.endpoint);
      }
    }

    if (failedSubscriptions.length === 0) {
      return;
    }

    await this.db
      .delete(pushSubscriptions)
      .where(inArray(pushSubscriptions.endpoint, failedSubscriptions));
  }
}
