import type { ChatRepository } from "../repository/chat.repository.js";
import type { UsersRepository } from "../repository/users.repository.js";

export class ChatService {
  public constructor(
    private chatRepo: ChatRepository,
    private userRepo: UsersRepository
  ) {}

  public async getChatHistory(fromId: number, toId: number) {
    const fromExist = await this.userRepo.findById(fromId);
    if (!fromExist) {
      return {
        type: 1,
        error: "User from not found",
      };
    }

    const toExist = await this.userRepo.findById(toId);
    if (!toExist) {
      return {
        type: 1,
        error: "User to not found",
      };
    }
    const res = await this.chatRepo.getByTwoId(fromId, toId);

    if (res === undefined) {
      return {
        type: 3,
        error: "Failed get chat history",
      };
    }

    return {
      type: 0,
      data: res.reverse(),
    };
  }

  public async create(fromId: number, toId: number, message: string) {
    const res = await this.chatRepo.create({ fromId, toId, message });
    if (res === undefined) {
      return {
        type: 3,
        error: "Failed create chat",
      };
    }

    return {
      type: 0,
      data: res,
    };
  }

  public async delete(userId1: number, userId2: number) {
    const res = await this.chatRepo.delete(userId1, userId2);
    if (res === undefined) {
      return {
        type: 3,
        error: "Failed delete chat",
      };
    }

    return {
      type: 0,
      data: res,
    };
  }

  public async getUserAndLastChat(userId: number) {
    const res = await this.chatRepo.getUserWithLastChat(userId);

    if (res === undefined) {
      return {
        type: 3,
        error: "Failed get list user with last chat ",
      };
    }
    return {
      type: 0,
      data: res,
    };
  }
}
