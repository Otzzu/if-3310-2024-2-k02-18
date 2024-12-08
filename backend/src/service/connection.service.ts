import type { ChatRepository } from "../repository/chat.repository.js";
import type { ConnectionRepository } from "../repository/connection.repository.js";
import type { ConnectionRequestRepository } from "../repository/connectionReq.repository.js";
import type { UsersRepository } from "../repository/users.repository.js";

export class ConnectionService {
  public constructor(
    private connRepo: ConnectionRepository,
    private connReqRepo: ConnectionRequestRepository,
    private userRepo: UsersRepository,
  ) {}

  public async makeConnectionReq(fromId: number, toId: number) {
    const fromExist = await this.userRepo.findById(fromId);

    if (fromId === toId) {
      return {
        type: 2,
        error: "Cannot make connection to yourself",
      };
    }
    if (!fromExist) {
      return {
        type: 1,
        error: "User not found",
      };
    }

    const toExist = await this.userRepo.findById(toId);
    if (!toExist) {
      return {
        type: 1,
        error: "User to connect not found",
      };
    }

    const connectionReqExist = await this.connReqRepo.findByTwoUserId(
      fromId,
      toId
    );

    if (connectionReqExist) {
      return {
        type: 2,
        error: "You have been make connection request with that user",
      };
    }
    const connectionExist = await this.connRepo.findByTwoUserId(fromId, toId);

    if (connectionExist === undefined) {
      return {
        type: 3,
        error: "Failed created connection request",
      };
    }

    if (connectionExist?.length === 2) {
      return {
        type: 2,
        error: "You have been connection with that user",
      };
    }

    const createdData = await this.connReqRepo.create({
      fromId,
      toId,
    });

    if (createdData === undefined) {
      return {
        type: 3,
        error: "Failed created connection request",
      };
    }

    return {
      type: 0,
      data: createdData,
    };
  }

  public async deleteConn(fromId: number, toId: number) {
    const connectionExist = await this.connRepo.findByTwoUserId(fromId, toId);

    if (connectionExist === undefined) {
      return {
        type: 3,
        error: "Failed delete connection",
      };
    }

    if (connectionExist?.length !== 2) {
      return {
        type: 1,
        error: "Connection not found",
      };
    }

    const deletedData = await this.connRepo.delete(fromId, toId);

    if (deletedData === undefined) {
      return {
        type: 3,
        error: "Failed delete connection",
      };
    }

    return {
      type: 0,
      data: deletedData,
    };
  }

  public async acceptConnReq(fromId: number, toId: number) {
    // console.log(fromId, toId);
    const fromExist = await this.userRepo.findById(fromId);
    if (!fromExist) {
      return {
        type: 1,
        error: "Connection request not found",
      };
    }

    const toExist = await this.userRepo.findById(toId);
    if (!toExist) {
      return {
        type: 1,
        error: "Connection request not found",
      };
    }
    const success = await this.connReqRepo.accept(fromId, toId);

    if (!success) {
      return {
        type: 3,
        error: "Failed accept connection",
      };
    }

    return {
      type: 0,
      data: success,
    };
  }

  public async checkConnection(userId1: number, userId2: number) {
    const res = await this.connRepo.findByTwoUserId(userId1, userId2);

    if (res === undefined) {
      return {
        type: 3,
        error: "Failed check connection",
      };
    }

    if (res.length === 2) {
      return {
        type: 0,
        data: "CONNECT",
      };
    }

    const res2 = await this.connReqRepo.findByTwoUserId(userId1, userId2);

    if (res2) {
      return {
        type: 0,
        data: "PENDING",
      };
    }

    return {
      type: 0,
      data: "UNCONNECT",
    };
  }

  public async rejectConnReq(fromId: number, toId: number) {
    const fromExist = await this.userRepo.findById(fromId);
    if (!fromExist) {
      return {
        type: 1,
        error: "Connection request not found",
      };
    }

    const toExist = await this.userRepo.findById(toId);
    if (!toExist) {
      return {
        type: 1,
        error: "Connection request not found",
      };
    }
    const success = await this.connReqRepo.reject(fromId, toId);

    if (!success) {
      return {
        type: 3,
        error: "Failed reject connection",
      };
    }

    return {
      type: 0,
      data: success,
    };
  }
}
