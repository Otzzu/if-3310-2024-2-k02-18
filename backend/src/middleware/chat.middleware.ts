import type { Socket } from "socket.io";
import cookie from "cookie";
import { verify } from "hono/jwt";

export const authenticateSocket = async (socket: Socket, next: Function) => {
  const cookies = cookie.parse(socket.request.headers.cookie || "");
  const token = cookies.token;

  if (!token) {
    return next(new Error("Authentication error: No token provided"));
  }

  try {
    const payload = await verify(
      token,
      process.env.JWT_SECRET ||
        "m3tY3BdcjpSIS0LjDFvIOGyxA3Hz1o_NVBh2uFfXVtHAb8IBzDFmbz2EI1gQKfpaRTkA1DjvOxsMkS99ZAFr_w",
      "HS512"
    );
    socket.data = payload;
    next();
  } catch (err) {
    next(new Error("Authentication error: Invalid cookies"));
  }
};
