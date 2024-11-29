import type { InferInsertModel } from "drizzle-orm";
import type { PushRepository } from "../repository/push.repository.js";
import type { pushSubscriptions } from "../db/schema.js";

export class PushService {
  public constructor(private pushRepo: PushRepository) {}

  public async createOrUpdate(
    data: Omit<InferInsertModel<typeof pushSubscriptions>, "createdAt">
  ) {
    return await this.pushRepo.createOrUpdate(data);
  }

  public async putLogout(data: { endpoint: string }) {
    return await this.pushRepo.putLogout(data);
  }

  public async getAllPushSubscriptions() {
    return await this.pushRepo.getAllPushSubscriptions();
  }

  public async getPushSubscriptionsByUser(userId: number) {
    return await this.pushRepo.getPushSubscriptionsByUser(userId);
  }
}
