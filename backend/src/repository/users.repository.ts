import { eq } from "drizzle-orm";
import type { Database } from "../db/index.js";
import { users } from "../db/schema.js";
import type { UserInsertSchema } from "../schema/user.schema.js";

export class UsersRepository {
  public constructor(private db: Database) {}

  public async findByEmail(email: string) {
    return await this.db.query.users.findFirst({
      where: eq(users.email, email),
    });
  }

  public async findByUsername(username: string) {
    return await this.db.query.users.findFirst({
      where: eq(users.username, username),
    });
  }

  public async create(newUser: UserInsertSchema) {
    try {
      return await this.db
        .insert(users)
        .values({
          email: newUser.email,
          username: newUser.username,
          passwordHash: newUser.passwordHash,
          updatedAt: new Date().toISOString(),
          profilePhotoPath: "",
          fullName: newUser.fullName
        })
        .returning()
        .then((d) => d[0]);
    } catch (err) {
      return undefined;
    }
  }
}
