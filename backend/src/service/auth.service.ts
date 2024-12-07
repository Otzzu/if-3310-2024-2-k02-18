import { UsersRepository } from "../repository/users.repository.js";
import * as bcrypt from "bcrypt";
import { sign } from "hono/jwt";
import "dotenv/config";

export class AuthService {
  public constructor(private userRepo: UsersRepository) {}

  public validateEmail(email: string) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
  }
  public async login(identifier: string, password: string) {
    let user;
    if (this.validateEmail(identifier)) {
      user = await this.userRepo.findByEmail(identifier);
    } else {
      user = await this.userRepo.findByUsername(identifier);
    }

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return undefined;
    }
    // if (!user) {
    //   return undefined;
    // }

    const currentTime = Math.floor(Date.now() / 1000);
    const payload = {
      userId: user.id,
      email: user.email,
      iat: currentTime,
      exp: currentTime + 3600,
      nbf: currentTime,
    };

    console.log("jwt", process.env.JWT_SECRET);
    const jwtToken = await sign(
      payload,
      process.env.JWT_SECRET ||
        "m3tY3BdcjpSIS0LjDFvIOGyxA3Hz1o_NVBh2uFfXVtHAb8IBzDFmbz2EI1gQKfpaRTkA1DjvOxsMkS99ZAFr_w",
      "HS512"
    );

    return jwtToken;
  }

  public async register(
    email: string,
    name: string,
    username: string,
    password: string
  ) {
    if (!this.validateEmail(email)) {
      return {
        success: false,
        error: {
          email: "Email is not valid",
        },
      };
    }

    let userExist = await this.userRepo.findByUsername(username);

    if (userExist) {
      return {
        success: false,
        error: {
          username: "Username has been used",
        },
      };
    }

    userExist = await this.userRepo.findByEmail(email);

    if (userExist) {
      return {
        success: false,
        error: {
          email: "Email has been used",
        },
      };
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const userCreated = await this.userRepo.create({
      email,
      fullName: name,
      username,
      passwordHash,
    });

    if (userCreated) {
      const currentTime = Math.floor(Date.now() / 1000);
      const payload = {
        userId: userCreated.id,
        email: userCreated.email,
        iat: currentTime,
        exp: currentTime + 3600,
        nbf: currentTime,
      };

      const jwtToken = await sign(
        payload,
        process.env.JWT_SECRET ||
          "m3tY3BdcjpSIS0LjDFvIOGyxA3Hz1o_NVBh2uFfXVtHAb8IBzDFmbz2EI1gQKfpaRTkA1DjvOxsMkS99ZAFr_w",
        "HS512"
      );
      return {
        success: true,
        data: jwtToken,
      };
    } else {
      return {
        success: false,
      };
    }
  }
}
