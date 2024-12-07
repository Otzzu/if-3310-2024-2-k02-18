import { db } from "../db/index.js";
import { ChatRepository } from "../repository/chat.repository.js";
import { ConnectionRepository } from "../repository/connection.repository.js";
import { ConnectionRequestRepository } from "../repository/connectionReq.repository.js";
import { FeedRepository } from "../repository/feed.repository.js";
import { PushRepository } from "../repository/push.repository.js";
import { UsersRepository } from "../repository/users.repository.js";
import { AuthService } from "../service/auth.service.js";
import { ChatService } from "../service/chat.service.js";
import { ConnectionService } from "../service/connection.service.js";
import { FeedService } from "../service/feed.service.js";
import { ProfileService } from "../service/profile.service.js";
import { PushService } from "../service/push.service.js";
import { UsersService } from "../service/users.service.js";

export const userRepo = new UsersRepository(db);
export const pushRepo = new PushRepository(db);
export const chatRepo = new ChatRepository(db);
export const feedRepo = new FeedRepository(db);
export const connectionRepo = new ConnectionRepository(db);
export const connectionReqRepo = new ConnectionRequestRepository(db);

export const authService = new AuthService(userRepo);
export const pushService = new PushService(pushRepo);
export const connectionService = new ConnectionService(
  connectionRepo,
  connectionReqRepo,
  userRepo,
  chatRepo
);
export const usersService = new UsersService(
  userRepo,
  connectionRepo,
  connectionReqRepo
);
export const feedService = new FeedService(
  feedRepo,
  connectionRepo,
  pushRepo,
  userRepo
);
export const profileService = new ProfileService(userRepo, connectionRepo);
export const chatService = new ChatService(chatRepo, userRepo);
