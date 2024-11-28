import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MoreHorizontal, Search } from "lucide-react";
import dummy1 from "@/assets/dummy1.gif";
import { cn } from "@/lib/utils";
import {
  NavLink,
  Outlet,
  redirect,
  useNavigate,
  useOutletContext,
} from "react-router";
import { useQuery } from "@tanstack/react-query";
import userTemplate from "@/assets/user.png";
import { ChatHistoryBodyRes, GetUserConnBodyRes, SelfBodyRes } from "@/api";
import { client } from "@/lib/client";
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { Input } from "@/components/ui/input";

export default function ChatPage() {
  const ctx: { user: SelfBodyRes["body"] } = useOutletContext();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<
    GetUserConnBodyRes["body"]["user_connection"]
  >([]);
  const navigate = useNavigate();

  if (!ctx.user) {
    console.log("tidak login");
    navigate("/login");
    return;
  }
  const query = useQuery({
    queryKey: ["connection", { id: ctx.user.id }],
    queryFn: async () => {
      return await client.users.getUserConnections({ userId: ctx.user.id! });
    },
  });

  useEffect(() => {
    if (query.data) setUsers(query.data.body.user_connection);
  }, [query.data]);

  useEffect(() => {
    if (ctx.user) {
      const socketCr = io("ws://localhost:3000", {
        auth: { id: ctx.user.id!.toString() },
      });

      setSocket(socketCr);
    }
    return () => {
      socket?.close();
    };
  }, [ctx.user]);

  useEffect(() => {
    if (socket) {
      socket.on("reply", (d: ChatHistoryBodyRes["body"]["data"][0]) => {
        console.log("masuk", d);
      });
    }
  }, [socket]);

  return (
    <div className="flex flex-row h-fit bg-[#f3f2ef] w-full">
      <div className="flex shadow-md h-[calc(100vh-80px)] flex-[0.7] flex-col w-96 bg-white border-r">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold text-[#191919]">Messaging</h1>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-[#666666]" />
            <Input
              className="pl-9 bg-[#eef3f8] border-none"
              placeholder="Search user"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-y-auto h-full bg-white">
          {users
            .filter(
              (u) =>
                u.fullName?.includes(search) ||
                u.username.includes(search) ||
                u.email.includes(search)
            )
            .map((conn) => (
              <NavLink
                to={`/messaging/${conn.id}`}
                key={conn.id}
                className={({ isActive }) =>
                  cn(
                    "flex flex-row items-center gap-3 p-4 cursor-pointer border-b relative",
                    isActive ? "bg-[#EDF3F8]" : "hover:bg-[#f3f2ef]"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#057642]" />
                    )}
                    <Avatar className="h-12 w-12">
                      <AvatarImage
                        src={conn.profilePhotoPath || userTemplate}
                      />

                      <AvatarFallback>
                        {conn.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold truncate text-[#191919]">
                          {conn.fullName}
                        </h3>
                        <div className="flex items-center gap-2"></div>
                      </div>
                    </div>
                  </>
                )}
              </NavLink>
            ))}
        </div>
      </div>

      <Outlet context={{ user: ctx.user, socket: socket }} />

      <aside className="flex flex-col w-80 bg-[#f3f2ef] px-4 gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="text-lg font-bold mb-2">Job seeker guidance</h2>
          <p className="text-sm text-gray-600 mb-3">
            Recommended based on your activity
          </p>
          <div className="flex items-center mb-3">
            <div className="text-base font-semibold mr-4">
              I want to improve my resume
            </div>
            <img
              alt="dummy img"
              src={dummy1}
              className="h-14 w-auto rounded-md bg-gray-100"
            />
          </div>
          <p className="text-sm text-gray-600">
            Explore our curated guide of expert-led courses, such as how to
            improve your resume and grow your network, to help you land your
            next opportunity.
          </p>
        </div>

        <footer className="text-xs text-[#666666] flex items-center justify-center w-full  text-center gap-[1px]">
          <span className="font-semibold text-[#0a66c2]">Linkin</span>
          <span className="bg-[#0a66c2] text-white px-0.5 mr-1">Purry</span>
          <span>LinkinPurry Corporation © 2024</span>
        </footer>
      </aside>
    </div>
  );
}
