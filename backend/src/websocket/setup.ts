import type { ServerType } from "@hono/node-server";
import { Server } from "socket.io";
import type { Message } from "../schema/chat.schema.js";
import { chatService, pushService } from "../lib/container.js";
import { authenticateSocket } from "../middleware/chat.middleware.js";
import { sendNotificationToAll } from "../lib/push.js";
import "dotenv/config";

export default function setupWebsocket(httpServer: ServerType) {
  const io = new Server(httpServer, {
    cors: {
      origin: ["http://localhost:5173", "http://localhost:4173"],
      credentials: true,
    },
  });

  io.use(authenticateSocket);

  io.on("connection", async (socket) => {
    await socket.join(`chat:${socket.handshake.auth.id}`);
    const payload = socket.data;
    // console.log("connected", socket.handshake.auth.id, socket.id);

    socket.on("disconnect", () => {
      socket.leave(socket.handshake.auth.id as string);
    });

    socket.on("message", async (msg: Message) => {
      if (payload.userId !== msg.fromId) {
        socket.disconnect();
      }
      // console.log("message ", msg);
      const res = await chatService.create(msg.fromId, msg.toId, msg.message);

      if (res.type === 0) {
        const subs = await pushService.getPushSubscriptionsByUser(msg.toId);
        await sendNotificationToAll(subs, {
          title: "New Message",

          options: {
            timestamp: Date.now(),
            body: `${msg.toName ? msg.toName + ": " : ""}${msg.message}`,
            url: `/mesaging/${msg.fromId}`,
            data: {
              url: `/messaging/${msg.fromId}`,
            },
          },
        });
        socket.to(`chat:${msg.toId.toString()}`).emit("reply", {
          ...res.data!,
        });
        io.to(`chat:${msg.fromId.toString()}`).emit("reply", {
          ...res.data!,
        });
      }
    });
  });
}
