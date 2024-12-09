import { asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import type { Database } from "../db/index.js";
import { connection, feed, users } from "../db/schema.js";
import type {
  UserInsertSchema,
  UserUpdateSchema,
} from "../schema/users.schema.js";

export class UsersRepository {
  public constructor(private db: Database) {}

  public async findByEmail(email: string) {
    try {
      // console.log("tes");
      return await this.db.query.users.findFirst({
        where: eq(users.email, email),
      });
    } catch (err) {
      console.log(err);
      return undefined;
    }
  }

  public async findById(id: number) {
    try {
      return await this.db.query.users.findFirst({
        where: eq(users.id, id),
      });
    } catch (err) {
      return undefined;
    }
  }

  public async findByUsername(username: string) {
    try {
      // console.log("tes");

      return await this.db.query.users.findFirst({
        where: eq(users.username, username),
      });
    } catch (err) {
      console.log(err);

      return undefined;
    }
  }

  public async create(newUser: UserInsertSchema) {
    try {
      const date = new Date();
      const res = await this.db
        .insert(users)
        .values({
          email: newUser.email,
          username: newUser.username,
          passwordHash: newUser.passwordHash,
          updatedAt: date.toISOString(),
          profilePhotoPath: "",
          fullName: newUser.fullName,
          workHistory: "",
          skills: "",
        })
        .returning()
        .then((d) => d[0]);
      return res;
    } catch (err) {
      return undefined;
    }
  }

  public async update(userId: number, newUser: UserUpdateSchema) {
    try {
      const date = new Date();
      const res = await this.db
        .update(users)
        .set({
          // email: newUser.email,
          updatedAt: new Date().toISOString(),
          profilePhotoPath: newUser.profilePhotoPath,
          fullName: newUser.fullName,
          skills: newUser.skills,
          workHistory: newUser.workHistory,
          username: newUser.username,
        })
        .where(eq(users.id, userId))
        .returning()
        .then((d) => d[0]);

      return res;
    } catch (err) {
      return undefined;
    }
  }

  public async getByFilter(query: string) {
    try {
      return await this.db.query.users.findMany({
        orderBy: asc(users.fullName),
        columns: {
          id: true,
          fullName: true,
          profilePhotoPath: true,
          username: true,
          email: true,
        },
        where: or(
          ilike(users.fullName, `%${query}%`),
          ilike(users.username, `%${query}%`),
          ilike(users.email, `%${query}%`)
        ),
      });
    } catch (err) {
      return undefined;
    }
  }

  public async getWithLevelAccess(
    access: {
      username: boolean;
      email: boolean;
      fullName: boolean;
      workHistory: boolean;
      skills: boolean;
      profilePhotoPath: boolean;
      feed: boolean;
    },
    userId: number
  ) {
    try {
      const { feed: isFeed, ...partialSelectCriteria } = access;

      return await this.db.query.users.findFirst({
        where: eq(users.id, userId),
        columns: {
          ...partialSelectCriteria,
          id: true,
          createdAt: true,
          updatedAt: true,
        },
        with: {
          feeds: isFeed
            ? {
                limit: 5,
                orderBy: desc(feed.createdAt),
              }
            : undefined,
          // connections_fromId: {
          //   columns: {
          //     toId: true,
          //   },
          // },
        },
      });
    } catch (err) {
      return undefined;
    }
  }
}
