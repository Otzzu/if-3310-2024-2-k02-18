import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  NavLink,
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router";
import userTemplate from "@/assets/user.png";
import { useQuery } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import { MouseEventHandler, useEffect, useRef, useState } from "react";
import { Socket } from "socket.io-client";
import { ChatHistoryBodyRes } from "@/api";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn, formatTime } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { ChevronDown, ChevronLeft } from "lucide-react";

export default function ChatPageDetail() {
  const ctx: { socket: Socket } = useOutletContext();
  const { user } = useAuth();
  const navigate = useNavigate();
  const param = useParams();
  const [message, setMessage] = useState("");
  const bottomChat = useRef<HTMLDivElement | null>(null);
  const chatContainer = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(window.innerWidth);
  const location = useLocation();

  const getProfileUser = useQuery({
    queryKey: ["profile", { id: param.userId }],
    queryFn: async () => {
      return await client.profile.getProfile({
        userId: Number.parseInt(param.userId!),
      });
    },
    enabled: !!param.userId,
  });

  const getChatHis = useQuery({
    queryKey: ["chat", { toId: param.userId }],
    queryFn: async () => {
      return await client.chat.getChatHistory({
        toId: Number.parseInt(param.userId!),
      });
    },
    enabled: !!param.userId,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });

  const handleGoDown = () => {
    if (bottomChat.current)
      bottomChat.current.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (bottomChat.current && getChatHis.isSuccess) {
      bottomChat.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [getChatHis.data?.body, getChatHis.isSuccess]);

  const handleKeyPress = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (ctx.socket && param.userId && message && user) {
        const messageWS = {
          fromId: user.id,
          toId: Number.parseInt(param.userId),
          message: message,
          toName: getProfileUser.data?.body.fullName || "",
        };

        ctx.socket.emit("message", messageWS);

        setMessage("");
      }
    }
  };

  const handleSubmit: MouseEventHandler<HTMLButtonElement> = async (e) => {
    e.preventDefault();
    if (ctx.socket && param.userId && message && user) {
      const messageWS = {
        fromId: user.id,
        toId: Number.parseInt(param.userId),
        message: message,
        toName: getProfileUser.data?.body.fullName || "",
      };

      ctx.socket.emit("message", messageWS);

      setMessage("");
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (user && ctx.socket) {
      ctx.socket.on("connect_error", (err) => {
        console.log(err);
        navigate("/login");
      });
      ctx.socket.on("reply", (d: ChatHistoryBodyRes["body"][0]) => {
        if (param.userId) {
          if (
            d.fromId !== Number.parseInt(param.userId) &&
            d.toId !== Number.parseInt(param.userId)
          ) {
            return;
          }
          queryClient.setQueryData<ChatHistoryBodyRes>(
            ["chat", { toId: param.userId }],
            (oldData) => {
              if (oldData) {
                return {
                  ...oldData,
                  body: [...oldData.body, d],
                };
              }

              return oldData;
            }
          );
        }
      });
    }
    return () => {
      ctx.socket?.off("reply");
    };
  }, [user, param.userId, ctx.socket]);

  return (
    <div
      className={cn(
        "flex-1 w-full flex flex-col h-[calc(100vh-80px)] shadow-md bg-white rounded-lg sm:rounded-l-none",
        location.pathname === "/messaging" && width < 640 ? "hidden" : ""
      )}
    >
      {param.userId ? (
        <>
          <div className="p-4 border-b bg-white flex items-center justify-between rounded-t-lg">
            <div className="flex flex-row items-center gap-2">
              <NavLink to="/messaging" className="sm:hidden">
                <ChevronLeft className="w-6 h-6 cursor-pointer" />
              </NavLink>
              <Avatar className="h-14 w-14">
                <AvatarImage
                  src={
                    getProfileUser.isSuccess && getProfileUser.data
                      ? getProfileUser.data?.body.profile_photo || userTemplate
                      : userTemplate
                  }
                />
                <AvatarFallback>
                  {getProfileUser.isSuccess &&
                    getProfileUser.data &&
                    getProfileUser.data.body.username &&
                    getProfileUser.data.body.username.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold text-[#191919]">
                  {getProfileUser.isSuccess && getProfileUser.data
                    ? getProfileUser.data.body.fullName
                    : ""}
                </h2>

                <p className="text-xs text-[#666666]">
                  {getProfileUser.isSuccess &&
                  getProfileUser.data &&
                  getProfileUser.data.body.connection_count === 0
                    ? "No"
                    : getProfileUser.data &&
                      getProfileUser.data.body.connection_count}{" "}
                  connections
                </p>
              </div>
            </div>
          </div>

          <ScrollArea
            ref={chatContainer}
            className="relative flex-1 px-4 h-full flex flex-col justify-start"
          >
            {getChatHis.status === "success" &&
              getChatHis.data?.body.length > 0 &&
              [
                ...getChatHis.data.body,
                { id: -1, toId: -1, fromId: -1, message: "", timestamp: "" },
              ].map((c, index) => (
                <div key={c.id}>
                  {c.id !== -1 &&
                    c.fromId === Number.parseInt(param.userId!) && (
                      <div
                        key={c.id}
                        className={cn(
                          "flex flex-row gap-3 justify-start mb-4",
                          index === 0 && "mt-4"
                        )}
                      >
                        <Avatar className="h-10 w-10">
                          <AvatarImage
                            src={
                              getProfileUser.isSuccess && getProfileUser.data
                                ? getProfileUser.data.body.profile_photo ||
                                  userTemplate
                                : userTemplate
                            }
                          />
                          <AvatarFallback>
                            {getProfileUser.isSuccess &&
                              getProfileUser.data &&
                              getProfileUser.data.body.username &&
                              getProfileUser.data.body.username
                                .slice(0, 2)
                                .toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col items-start">
                          <div className="flex items-baseline gap-2 ">
                            <span className="font-semibold text-[#191919] ">
                              {getProfileUser.isSuccess &&
                                getProfileUser.data &&
                                getProfileUser.data.body.fullName}
                            </span>
                            <span className="text-xs text-[#666666]">
                              {formatTime(c.timestamp)}
                            </span>
                          </div>
                          <div
                            className="mt-1 p-3 bg-white border border-[#e0e0e0] w-fit max-w-[300px] rounded-lg rounded-tl-none overflow-hidden"
                            style={{
                              wordWrap: "break-word",
                              overflowWrap: "break-word",
                              whiteSpace: "normal",
                            }}
                          >
                            {c.message}
                          </div>
                        </div>
                      </div>
                    )}

                  {c.id !== -1 &&
                    c.fromId !== Number.parseInt(param.userId!) && (
                      <div
                        key={c.id}
                        className={cn(
                          "flex flex-row gap-3 mb-4 justify-end",
                          index === 0 && "mt-4"
                        )}
                      >
                        <div className="text-right flex flex-col items-end">
                          <span className="text-xs text-[#666666]">
                            {formatTime(c.timestamp)}
                          </span>
                          <div
                            className="mt-1 p-3 bg-white border border-[#e0e0e0] w-fit max-w-[300px] rounded-lg rounded-tl-none overflow-hidden"
                            style={{
                              wordWrap: "break-word",
                              overflowWrap: "break-word",
                              whiteSpace: "normal",
                            }}
                          >
                            {c.message}
                          </div>
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarImage
                            src={user?.profilePhotoPath || userTemplate}
                          />
                          <AvatarFallback>
                            {user?.username.slice(0, 2).toString() || "??"}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                    )}
                  {c.id === -1 && (
                    <div className=" w-full h-1 bottom-0" ref={bottomChat} />
                  )}
                </div>
              ))}
          </ScrollArea>

          <div className="p-4 bg-white border-t rounded-lg">
            <div className="flex flex-col gap-2">
              <Textarea
                placeholder="Write message..."
                value={message}
                className="min-h-[100px] resize-none border-none bg-[#f4f2ee] focus-visible:ring-0 focus-visible:ring-offset-0 p-4"
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyPress}
              />
              <div className="flex justify-end gap-4 items-center">
                <Button onClick={handleGoDown} variant="ghost" size="icon">
                  <ChevronDown />
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="bg-[#0a66c2] hover:bg-[#004182] text-white rounded-full"
                >
                  Send
                </Button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="w-full h-full flex justify-center items-center">
          <h1 className="text-xl font-bold text-gray-500">
            Choose People to Message
          </h1>
        </div>
      )}
    </div>
  );
}
