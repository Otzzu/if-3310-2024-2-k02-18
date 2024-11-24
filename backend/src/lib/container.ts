import { db } from "../db/index.js";
import { FeedRepository } from "../repository/feed.repository.js";
import { UsersRepository } from "../repository/users.repository.js";
import { AuthService } from "../service/auth.service.js";
import { FeedService } from "../service/feed.service.js";


const userRepo = new UsersRepository(db);
const feedRepo = new FeedRepository(db);


export const authService = new AuthService(userRepo);
export const feedService = new FeedService(feedRepo);