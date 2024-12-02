import { asc, desc, eq, ilike, or } from "drizzle-orm";
import type { Database } from "../db/index.js";
import { feed, users } from "../db/schema.js";
import type {
  UserInsertSchema,
  UserUpdateSchema,
} from "../schema/users.schema.js";

export class UsersRepository {
  public constructor(private db: Database) {}

  public async findByEmail(email: string) {
    try {
      return await this.db.query.users.findFirst({
        where: eq(users.email, email),
      });
    } catch (err) {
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
      return await this.db.query.users.findFirst({
        where: eq(users.username, username),
      });
    } catch (err) {
      return undefined;
    }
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
          fullName: newUser.fullName,
        })
        .returning()
        .then((d) => d[0]);
    } catch (err) {
      return undefined;
    }
  }

  public async update(newUser: UserUpdateSchema) {
    try {
      // if (newUser.profilePhotoPath.length === 0) {
      //   return await this.db
      //     .update(users)
      //     .set({
      //       // email: newUser.email,
      //       updatedAt: new Date().toISOString(),
      //       fullName: newUser.fullName,
      //       skills: newUser.skills,
      //       workHistory: newUser.workHistory,
      //     })
      //     .returning()
      //     .then((d) => d[0]);
      // }

      return await this.db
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
        .returning()
        .then((d) => d[0]);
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
          feeds: isFeed ? {
            limit: 5,
            orderBy: desc(feed.createdAt)
            
          } : undefined,
        },
      });
    } catch (err) {
      return undefined;
    }
  }
}
