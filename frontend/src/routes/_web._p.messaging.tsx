import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plus, Search } from "lucide-react";
import dummy1 from "@/assets/dummy1.gif";
import { cn, formatTime } from "@/lib/utils";
import { NavLink, Outlet, useLocation } from "react-router";
import { useQuery } from "@tanstack/react-query";
import userTemplate from "@/assets/user.png";
import { ChatHistoryBodyRes, ListChatBodyRes } from "@/api";
import { client } from "@/lib/client";
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ConnDialog } from "@/components/conn-dialog";

export default function ChatPage() {
  const { user } = useAuth();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<ListChatBodyRes["body"]>([]);
  const [openModal, setOpenModal] = useState(false);
  const location = useLocation();
  const [width, setWidth] = useState(window.innerWidth);

  const listChat = useQuery({
    queryKey: ["list-chat"],
    queryFn: async () => {
      return await client.chat.getListChat();
    },
    enabled: !!user,
  });

  useEffect(() => {
    console.log("twss");
    if (listChat.data) setUsers(listChat.data.body);
  }, [listChat.data, setUsers]);

  useEffect(() => {
    if (user) {
      const socketCr = io(
        import.meta.env.VITE_BASE_SOCKET_URL || "ws://localhost:3000",
        {
          auth: { id: user.id!.toString() },
          withCredentials: true,
        }
      );

      setSocket(socketCr);
    }
    return () => {
      socket?.close();
    };
  }, [user, setSocket]);

  useEffect(() => {
    if (socket) {
      socket.on("reply", (d: ChatHistoryBodyRes["body"][0]) => {
        // console.log("masuk", d);
        if (user) {
          if (d.fromId === user.id) {
            // console.log("jes");
            const dataChat = users.find((v) => v.user_data.id === d.toId);
            if (dataChat) {
              const body2 = users.filter((v) => v.user_data.id !== d.toId);
              dataChat.message = d.message;
              dataChat.timestamp = d.timestamp;
              dataChat.id = d.id;
              const newData = {
                ...dataChat,
                message: d.message,
                timestamp: d.timestamp,
              };
              console.log([newData, ...body2]);

              setUsers([newData, ...body2]);
            }
          } else {
            const dataChat = users.find((v) => v.user_data.id === d.fromId);
            if (dataChat) {
              const body2 = users.filter((v) => v.user_data.id !== d.fromId);
              dataChat.message = d.message;
              dataChat.timestamp = d.timestamp;
              dataChat.id = d.id;
              const newData = {
                ...dataChat,
                message: d.message,
                timestamp: d.timestamp,
              };
              console.log([newData, ...body2]);
              setUsers([newData, ...body2]);
            }
          }
        }
      });
    }
  }, [socket]);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="flex flex-row h-fit  bg-[#f3f2ef] w-full">
      {user && (
        <ConnDialog open={openModal} setOpen={setOpenModal} userId={user.id} />
      )}
      <div
        className={cn(
          "flex shadow-md h-[calc(100vh-80px)] flex-1 sm:flex-[0.7] flex-col sm:w-96 bg-white border-r rounded-t-lg sm:rounded-tr-none",
          location.pathname !== "/messaging" && width < 640 ? "hidden" : ""
        )}
      >
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold text-[#191919]">Messaging</h1>
            <Plus
              className="h-5 w-5 cursor-pointer"
              onClick={() => setOpenModal(true)}
            />
          </div>
          <div className="relative rounded-lg">
            <Search className="absolute left-3 top-3 h-4 w-4 text-[#666666]" />
            <Input
              className="pl-9 bg-[#eef3f8] border-none"
              placeholder="Search user"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <ScrollArea className="h-full bg-white relative rounded-b-lg sm:rounded-br-none">
          {users
            .filter(
              (u) =>
                u.user_data.fullName?.includes(search) ||
                u.user_data.username.includes(search)
            )
            .map((conn) => (
              <NavLink
                to={`/messaging/${conn.user_data.id}`}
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
                        src={conn.user_data.profilePhotoPath || userTemplate}
                      />

                      <AvatarFallback>
                        {conn.user_data.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col">
                        <div className="flex flex-row justify-between items-center">
                          <h3 className="font-semibold truncate flex-1 text-md text-[#191919]">
                            {conn.user_data.fullName}
                          </h3>
                          <p className="text-sm flex-[0.4] text-end text-gray-500">
                            {formatTime(conn.timestamp)}
                          </p>
                        </div>
                        <p className="text-gray-500 text-sm line-clamp-2">
                          {user && conn.fromId === user.id && "You: "}
                          {conn.message}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </NavLink>
            ))}
        </ScrollArea>
      </div>

      <Outlet context={{ socket: socket }} />

      <aside className="hidden lg:flex flex-col w-80 bg-[#f3f2ef] px-4 gap-4">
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
              className="h-14 w-auto rounded-lg bg-gray-100"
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
