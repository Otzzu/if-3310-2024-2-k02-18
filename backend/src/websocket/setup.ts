import type { ServerType } from "@hono/node-server";
import { Server } from "socket.io";
import type { Message } from "../schema/chat.schema.js";
import { chatService } from "../lib/container.js";
import { authenticateSocket } from "../middleware/chat.middleware.js";

export default function setupWebsocket(httpServer: ServerType) {
  const io = new Server(httpServer, {
    cors: {
      origin: ["http://localhost:5173", "http://localhost:4173"],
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
      if (payload.id !== msg.fromId) {
        return;
      }
      // console.log("message ", msg);
      const res = await chatService.create(msg.fromId, msg.toId, msg.message);

      if (res.type === 0) {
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
