import type { ConnectionRepository } from "../repository/connection.repository.js";
import type { ConnectionRequestRepository } from "../repository/connectionReq.repository.js";
import type { UsersRepository } from "../repository/users.repository.js";

export class UsersService {
  public constructor(
    private userRepo: UsersRepository,
    private connRepo: ConnectionRepository,
    private connReqRepo: ConnectionRequestRepository
  ) {}

  public async findByFilter(query: string) {
    return await this.userRepo.getByFilter(query);
  }

  public async findById(id: number) {
    return await this.userRepo.findById(id);
  }

  public async findByUserIdWithConnection(userId: number) {
    const userData = await this.userRepo.findById(userId);

    if (!userData) {
      return {
        type: 1,
        error: "User not found",
      };
    }

    const data = await this.connRepo.findByUserIdWithUser(userId);

    if (data === undefined) {
      return {
        type: 3,
        error: "Failed get connection data",
      };
    }

    const dataMap = data.map((conn) => {
      let anotherConn;

      if (conn.user_fromId.id === userId) {
        anotherConn = conn.user_toId;
      } else if (conn.user_toId.id === userId) {
        anotherConn = conn.user_fromId;
      }

      const {
        createdAt,
        updatedAt,
        passwordHash,
        workHistory,
        skills,
        ...anotherConnMap
      } = anotherConn!;
      return {
        ...anotherConnMap,
        fromId: conn.fromId,
        toId: conn.toId,
        connCreatedAt: conn.createdAt,
      };
    });

    const {
      passwordHash,
      skills,
      workHistory,
      createdAt,
      updatedAt,
      ...userDataMap
    } = userData;

    return {
      type: 0,
      data: {
        ...userDataMap,
        user_connection: dataMap,
      },
    };
  }

  public async findByUserIdWithConnectionReq(userId: number) {
    const userData = await this.userRepo.findById(userId);

    if (!userData) {
      return {
        type: 1,
        error: "User not found",
      };
    }

    const data = await this.connReqRepo.findByToUserIdWithUser(userId);

    if (data === undefined) {
      return {
        type: 3,
        error: "Failed get connection request data",
      };
    }

    const {
      passwordHash,
      skills,
      workHistory,
      createdAt,
      updatedAt,
      ...userDataMap
    } = userData;

    return {
      type: 0,
      data: {
        ...userDataMap,
        connection_req: data.map((d, index) => {
          const {
            createdAt,
            updatedAt,
            skills,
            workHistory,
            passwordHash,
            ...res
          } = d.user_fromId;
          return { ...res, connReqCreatedAt: data[index].createdAt };
        }),
      },
    };
  }
}
