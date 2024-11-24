import { db } from "../db/index.js";
import { ConnectionRepository } from "../repository/connection.repository.js";
import { FeedRepository } from "../repository/feed.repository.js";
import { UsersRepository } from "../repository/users.repository.js";
import { AuthService } from "../service/auth.service.js";
import { FeedService } from "../service/feed.service.js";
import { ProfileService } from "../service/profile.service.js";

export const userRepo = new UsersRepository(db);
export const feedRepo = new FeedRepository(db);
export const connectionRepo = new ConnectionRepository(db);

export const authService = new AuthService(userRepo);
export const feedService = new FeedService(feedRepo);
export const profileService = new ProfileService(userRepo, connectionRepo);
