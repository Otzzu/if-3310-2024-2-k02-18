import { db } from "../db/index.js";
import { UsersRepository } from "../repository/users.repository.js";
import { AuthService } from "../service/auth.service.js";


const userRepo = new UsersRepository(db);


export const authService = new AuthService(userRepo);