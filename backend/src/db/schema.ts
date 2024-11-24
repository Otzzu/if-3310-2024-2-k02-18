import {
  pgTable,
  unique,
  bigint,
  varchar,
  timestamp,
  foreignKey,
  text,
  json,
  primaryKey,
} from "drizzle-orm/pg-core";

import { relations } from "drizzle-orm/relations";

export const users = pgTable(
  "users",
  {
    id: bigint({ mode: "number" }).primaryKey().generatedByDefaultAsIdentity({
      name: "users_id_seq",
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    username: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", {
      withTimezone: true,
      mode: "string",
    }).notNull(),
  },
  (table) => {
    return [
      unique("users_username_key").on(table.username),
      unique("users_email_key").on(table.email),
    ];
  }
);

export const usersData = pgTable(
  "users_data",
  {
    userId: bigint("user_id", { mode: "number" }).primaryKey().notNull(),
    name: varchar({ length: 255 }).notNull(),
    profileImg: text("profile_img"),
    description: text(),
  },
  (table) => {
    return [
      foreignKey({
        columns: [table.userId],
        foreignColumns: [users.id],
        name: "users_data_user_id_fkey",
      }).onDelete("cascade"),
    ];
  }
);

export const feed = pgTable(
  "feed",
  {
    id: bigint({ mode: "number" }).primaryKey().generatedByDefaultAsIdentity({
      name: "feed_id_seq",
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", {
      withTimezone: true,
      mode: "string",
    }).notNull(),
    content: text().notNull(),
    userId: bigint("user_id", { mode: "number" }).notNull(),
  },
  (table) => {
    return [
      foreignKey({
        columns: [table.userId],
        foreignColumns: [users.id],
        name: "feed_user_id_fk_user_id",
      }).onDelete("cascade"),
    ];
  }
);

export const chat = pgTable(
  "chat",
  {
    id: bigint({ mode: "number" }).primaryKey().generatedByDefaultAsIdentity({
      name: "chat_id_seq",
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    timestamp: timestamp({ withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    fromId: bigint("from_id", { mode: "number" }).notNull(),
    toId: bigint("to_id", { mode: "number" }).notNull(),
    message: text().notNull(),
  },
  (table) => {
    return [
      foreignKey({
        columns: [table.fromId],
        foreignColumns: [users.id],
        name: "chat_from_id_fk_user_id",
      }).onDelete("cascade"),
      foreignKey({
        columns: [table.toId],
        foreignColumns: [users.id],
        name: "chat_to_id_fk_user_id",
      }).onDelete("cascade"),
    ];
  }
);

export const pushSubscriptions = pgTable(
  "push_subscriptions",
  {
    endpoint: text().primaryKey().notNull(),
    userId: bigint("user_id", { mode: "number" }),
    keys: json().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (table) => {
    return [
      foreignKey({
        columns: [table.userId],
        foreignColumns: [users.id],
        name: "push_subscriptions_user_id_fk",
      }).onDelete("set null"),
    ];
  }
);

export const connectionRequest = pgTable(
  "connection_request",
  {
    fromId: bigint("from_id", { mode: "number" }).notNull(),
    toId: bigint("to_id", { mode: "number" }).notNull(),
    createdAt: timestamp("created_at", {
      withTimezone: true,
      mode: "string",
    }).notNull(),
  },
  (table) => {
    return [
      foreignKey({
        columns: [table.fromId],
        foreignColumns: [users.id],
        name: "connection_request_from_id_fk_user_id",
      }).onDelete("cascade"),
      foreignKey({
        columns: [table.toId],
        foreignColumns: [users.id],
        name: "connection_request_to_id_fk_user_id",
      }).onDelete("cascade"),
      primaryKey({
        columns: [table.fromId, table.toId],
        name: "connection_request_pkey",
      }),
    ];
  }
);

export const connection = pgTable(
  "connection",
  {
    fromId: bigint("from_id", { mode: "number" }).notNull(),
    toId: bigint("to_id", { mode: "number" }).notNull(),
    createdAt: timestamp("created_at", {
      withTimezone: true,
      mode: "string",
    }).notNull(),
  },
  (table) => {
    return [
      foreignKey({
        columns: [table.fromId],
        foreignColumns: [users.id],
        name: "connection_from_id_fk_user_id",
      }).onDelete("cascade"),
      foreignKey({
        columns: [table.toId],
        foreignColumns: [users.id],
        name: "connection_to_id_fk_user_id",
      }).onDelete("cascade"),
      primaryKey({
        columns: [table.fromId, table.toId],
        name: "connection_pkey",
      }),
    ];
  }
);

export const pushSubscriptionsRelations = relations(
  pushSubscriptions,
  ({ one }) => ({
    user: one(users, {
      fields: [pushSubscriptions.userId],
      references: [users.id],
    }),
  })
);

export const usersRelations = relations(users, ({ many }) => ({
  pushSubscriptions: many(pushSubscriptions),
  usersData: many(usersData),
  feeds: many(feed),
  chats_fromId: many(chat, {
    relationName: "chat_fromId_users_id",
  }),
  chats_toId: many(chat, {
    relationName: "chat_toId_users_id",
  }),
  connectionRequests_fromId: many(connectionRequest, {
    relationName: "connectionRequest_fromId_users_id",
  }),
  connectionRequests_toId: many(connectionRequest, {
    relationName: "connectionRequest_toId_users_id",
  }),
  connections_fromId: many(connection, {
    relationName: "connection_fromId_users_id",
  }),
  connections_toId: many(connection, {
    relationName: "connection_toId_users_id",
  }),
}));

export const usersDataRelations = relations(usersData, ({ one }) => ({
  user: one(users, {
    fields: [usersData.userId],
    references: [users.id],
  }),
}));

export const feedRelations = relations(feed, ({ one }) => ({
  user: one(users, {
    fields: [feed.userId],
    references: [users.id],
  }),
}));

export const chatRelations = relations(chat, ({ one }) => ({
  user_fromId: one(users, {
    fields: [chat.fromId],
    references: [users.id],
    relationName: "chat_fromId_users_id",
  }),
  user_toId: one(users, {
    fields: [chat.toId],
    references: [users.id],
    relationName: "chat_toId_users_id",
  }),
}));

export const connectionRequestRelations = relations(
  connectionRequest,
  ({ one }) => ({
    user_fromId: one(users, {
      fields: [connectionRequest.fromId],
      references: [users.id],
      relationName: "connectionRequest_fromId_users_id",
    }),
    user_toId: one(users, {
      fields: [connectionRequest.toId],
      references: [users.id],
      relationName: "connectionRequest_toId_users_id",
    }),
  })
);

export const connectionRelations = relations(connection, ({ one }) => ({
  user_fromId: one(users, {
    fields: [connection.fromId],
    references: [users.id],
    relationName: "connection_fromId_users_id",
  }),
  user_toId: one(users, {
    fields: [connection.toId],
    references: [users.id],
    relationName: "connection_toId_users_id",
  }),
}));
