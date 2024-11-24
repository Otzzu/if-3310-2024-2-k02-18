import { relations } from "drizzle-orm/relations";
import { users, pushSubscriptions, usersData, feed, chat, connectionRequest, connection } from "./schema";

export const pushSubscriptionsRelations = relations(pushSubscriptions, ({one}) => ({
	user: one(users, {
		fields: [pushSubscriptions.userId],
		references: [users.id]
	}),
}));

export const usersRelations = relations(users, ({many}) => ({
	pushSubscriptions: many(pushSubscriptions),
	usersData: many(usersData),
	feeds: many(feed),
	chats_fromId: many(chat, {
		relationName: "chat_fromId_users_id"
	}),
	chats_toId: many(chat, {
		relationName: "chat_toId_users_id"
	}),
	connectionRequests_fromId: many(connectionRequest, {
		relationName: "connectionRequest_fromId_users_id"
	}),
	connectionRequests_toId: many(connectionRequest, {
		relationName: "connectionRequest_toId_users_id"
	}),
	connections_fromId: many(connection, {
		relationName: "connection_fromId_users_id"
	}),
	connections_toId: many(connection, {
		relationName: "connection_toId_users_id"
	}),
}));

export const usersDataRelations = relations(usersData, ({one}) => ({
	user: one(users, {
		fields: [usersData.userId],
		references: [users.id]
	}),
}));

export const feedRelations = relations(feed, ({one}) => ({
	user: one(users, {
		fields: [feed.userId],
		references: [users.id]
	}),
}));

export const chatRelations = relations(chat, ({one}) => ({
	user_fromId: one(users, {
		fields: [chat.fromId],
		references: [users.id],
		relationName: "chat_fromId_users_id"
	}),
	user_toId: one(users, {
		fields: [chat.toId],
		references: [users.id],
		relationName: "chat_toId_users_id"
	}),
}));

export const connectionRequestRelations = relations(connectionRequest, ({one}) => ({
	user_fromId: one(users, {
		fields: [connectionRequest.fromId],
		references: [users.id],
		relationName: "connectionRequest_fromId_users_id"
	}),
	user_toId: one(users, {
		fields: [connectionRequest.toId],
		references: [users.id],
		relationName: "connectionRequest_toId_users_id"
	}),
}));

export const connectionRelations = relations(connection, ({one}) => ({
	user_fromId: one(users, {
		fields: [connection.fromId],
		references: [users.id],
		relationName: "connection_fromId_users_id"
	}),
	user_toId: one(users, {
		fields: [connection.toId],
		references: [users.id],
		relationName: "connection_toId_users_id"
	}),
}));