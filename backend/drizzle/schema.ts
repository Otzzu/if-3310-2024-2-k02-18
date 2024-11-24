import { pgTable, foreignKey, text, bigint, json, timestamp, unique, varchar, primaryKey } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const pushSubscriptions = pgTable("push_subscriptions", {
	endpoint: text().primaryKey().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	userId: bigint("user_id", { mode: "number" }),
	keys: json().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		pushSubscriptionsUserIdFk: foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "push_subscriptions_user_id_fk"
		}).onDelete("set null"),
	}
});

export const users = pgTable("users", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	id: bigint({ mode: "number" }).primaryKey().generatedByDefaultAsIdentity({ name: "users_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 9223372036854775807, cache: 1 }),
	username: varchar({ length: 255 }).notNull(),
	email: varchar({ length: 255 }).notNull(),
	passwordHash: varchar("password_hash", { length: 255 }).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).notNull(),
}, (table) => {
	return {
		usersUsernameKey: unique("users_username_key").on(table.username),
		usersEmailKey: unique("users_email_key").on(table.email),
	}
});

export const usersData = pgTable("users_data", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	userId: bigint("user_id", { mode: "number" }).primaryKey().notNull(),
	name: varchar({ length: 255 }).notNull(),
	profileImg: text("profile_img"),
	description: text(),
}, (table) => {
	return {
		usersDataUserIdFkey: foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "users_data_user_id_fkey"
		}).onDelete("cascade"),
	}
});

export const feed = pgTable("feed", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	id: bigint({ mode: "number" }).primaryKey().generatedByDefaultAsIdentity({ name: "feed_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 9223372036854775807, cache: 1 }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).notNull(),
	content: text().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	userId: bigint("user_id", { mode: "number" }).notNull(),
}, (table) => {
	return {
		feedUserIdFkUserId: foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "feed_user_id_fk_user_id"
		}).onDelete("cascade"),
	}
});

export const chat = pgTable("chat", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	id: bigint({ mode: "number" }).primaryKey().generatedByDefaultAsIdentity({ name: "chat_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 9223372036854775807, cache: 1 }),
	timestamp: timestamp({ withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	fromId: bigint("from_id", { mode: "number" }).notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	toId: bigint("to_id", { mode: "number" }).notNull(),
	message: text().notNull(),
}, (table) => {
	return {
		chatFromIdFkUserId: foreignKey({
			columns: [table.fromId],
			foreignColumns: [users.id],
			name: "chat_from_id_fk_user_id"
		}).onDelete("cascade"),
		chatToIdFkUserId: foreignKey({
			columns: [table.toId],
			foreignColumns: [users.id],
			name: "chat_to_id_fk_user_id"
		}).onDelete("cascade"),
	}
});

export const connectionRequest = pgTable("connection_request", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	fromId: bigint("from_id", { mode: "number" }).notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	toId: bigint("to_id", { mode: "number" }).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).notNull(),
}, (table) => {
	return {
		connectionRequestFromIdFkUserId: foreignKey({
			columns: [table.fromId],
			foreignColumns: [users.id],
			name: "connection_request_from_id_fk_user_id"
		}).onDelete("cascade"),
		connectionRequestToIdFkUserId: foreignKey({
			columns: [table.toId],
			foreignColumns: [users.id],
			name: "connection_request_to_id_fk_user_id"
		}).onDelete("cascade"),
		connectionRequestPkey: primaryKey({ columns: [table.fromId, table.toId], name: "connection_request_pkey"}),
	}
});

export const connection = pgTable("connection", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	fromId: bigint("from_id", { mode: "number" }).notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	toId: bigint("to_id", { mode: "number" }).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).notNull(),
}, (table) => {
	return {
		connectionFromIdFkUserId: foreignKey({
			columns: [table.fromId],
			foreignColumns: [users.id],
			name: "connection_from_id_fk_user_id"
		}).onDelete("cascade"),
		connectionToIdFkUserId: foreignKey({
			columns: [table.toId],
			foreignColumns: [users.id],
			name: "connection_to_id_fk_user_id"
		}).onDelete("cascade"),
		connectionPkey: primaryKey({ columns: [table.fromId, table.toId], name: "connection_pkey"}),
	}
});
