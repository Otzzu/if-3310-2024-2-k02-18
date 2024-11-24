import { eq, or } from "drizzle-orm";
import type { Database } from "../db/index.js";
import { users, usersData } from "../db/schema.js";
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
      return await this.db.transaction(async (tx) => {
        const newUserData = await tx
          .insert(users)
          .values({
            email: newUser.email,
            username: newUser.username,
            passwordHash: newUser.passwordHash,
            updatedAt: (new Date()).toISOString(),
          })
          .returning()
          .then((d) => d[0]);

        const newUserDataData = await tx
          .insert(usersData)
          .values({
            name: newUser.name,
            userId: newUserData.id,
          })
          .returning()
          .then((d) => d[0]);

        return { ...newUserDataData, ...newUserData };
      });
    } catch (err) {
      return undefined;
    }
  }
}
