import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate, useOutletContext, useParams } from "react-router";
import userTemplate from "@/assets/user.png";
import {
  InfiniteData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import {
  MouseEventHandler,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Socket } from "socket.io-client";
import { ChatHistoryBodyRes } from "@/api";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn, formatTime } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

export default function ChatPageDetail() {
  const ctx: { socket: Socket } = useOutletContext();
  const { user } = useAuth();
  const navigate = useNavigate();
  const param = useParams();
  const [message, setMessage] = useState("");
  const bottomChat = useRef<HTMLDivElement | null>(null);
  const chatContainer = useRef<HTMLDivElement | null>(null);
  const [scrollHelper, setScrollHelper] = useState(1);
  const [first, setFirst] = useState(true);

  const getProfileUser = useQuery({
    queryKey: ["profile", { id: param.userId }],
    queryFn: async () => {
      return await client.profile.getProfile({
        userId: Number.parseInt(param.userId!),
      });
    },
    enabled: param.userId ? true : false,
  });

  const getChatHis = useInfiniteQuery({
    queryKey: ["chat", { toId: param.userId }],
    queryFn: async ({ pageParam }) => {
      return await client.chat.getChatHistory({
        limit: 10,
        cursor: pageParam === "" ? undefined : pageParam,
        toId: Number.parseInt(param.userId!),
      });
    },
    initialPageParam: new Date().toISOString(),
    getNextPageParam: (lastPage, _) =>
      lastPage.body.nextCursor !== "" ? lastPage.body.nextCursor : null,
    select: (data) => ({
      pages: [...data.pages].reverse(),
      pageParams: [...data.pageParams].reverse(),
    }),
    enabled: param.userId ? true : false,
  });

  useLayoutEffect(() => {
    if (bottomChat.current) {
      if (scrollHelper === 2) {
        bottomChat.current.scrollIntoView({ behavior: "smooth" });
        setScrollHelper(1);
      }
    }
  }, [scrollHelper, setScrollHelper]);

  useLayoutEffect(() => {
    if (bottomChat.current && first) {
      bottomChat.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [getChatHis.data]);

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

  const handleScroll = () => {
    if (chatContainer.current) {
      const { scrollTop } = chatContainer.current;
      if (
        scrollTop === 0 &&
        getChatHis.hasNextPage &&
        !getChatHis.isFetchingNextPage
      ) {
        getChatHis.fetchNextPage();
        setFirst(false);
      } else {
        setFirst(true);
      }
    }
  };

  useEffect(() => {
    if (user && ctx.socket) {
      ctx.socket.on("connect_error", (err) => {
        console.log(err);
        navigate("/login");
      });
      ctx.socket.on("reply", (d: ChatHistoryBodyRes["body"]["data"][0]) => {
        if (param.userId) {
          if (
            d.fromId !== Number.parseInt(param.userId) &&
            d.toId !== Number.parseInt(param.userId)
          ) {
            return;
          }
          queryClient.setQueryData<InfiniteData<ChatHistoryBodyRes, string>>(
            ["chat", { toId: param.userId }],
            (oldData) => {
              if (oldData !== undefined) {
                return {
                  pageParams: [d.timestamp, ...oldData.pageParams],
                  pages: [
                    {
                      success: true,
                      message: "Success get history data",
                      body: { data: [d], nextCursor: d.timestamp },
                    },
                    ...oldData.pages,
                  ],
                };
              }
              return oldData;
            }
          );

          if (d.fromId === user.id) {
            setScrollHelper(2);
          }
        }
      });
    }
    return () => {
      ctx.socket?.off("reply");
    };
  }, [user, param.userId, ctx.socket]);

  return (
    <div className="flex-1 w-full flex flex-col h-[calc(100vh-80px)] shadow-md bg-white">
      {param.userId ? (
        <>
          <div className="p-4 border-b bg-white flex items-center justify-between">
            <div className="flex items-center gap-3">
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
                    getProfileUser.data.body.username.slice(2).toUpperCase()}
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
            onScroll={handleScroll}
            ref={chatContainer}
            className="relative flex-1 px-4 h-full flex flex-col justify-start"
          >
            {getChatHis.status === "success" &&
              getChatHis.data?.pages
                .map((p) => p.body.data)
                .flat()
                .map((c, index) => (
                  <div key={c.id}>
                    {c.fromId === Number.parseInt(param.userId!) && (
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
                                .slice(2)
                                .toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col items-start">
                          <div className="flex items-baseline gap-2">
                            <span className="font-semibold text-[#191919]">
                              {getProfileUser.isSuccess &&
                                getProfileUser.data &&
                                getProfileUser.data.body.fullName}
                            </span>
                            <span className="text-xs text-[#666666]">
                              {formatTime(c.timestamp)}
                            </span>
                          </div>
                          <div className="mt-1 p-3 bg-white border border-[#e0e0e0] w-fit">
                            {c.message}
                          </div>
                        </div>
                      </div>
                    )}

                    {c.fromId !== Number.parseInt(param.userId!) && (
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
                          <div className="mt-1 p-3 bg-[#e3f1fd] border-none w-fit text-[#191919]">
                            {c.message}
                          </div>
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarImage
                            src={user?.profilePhotoPath || userTemplate}
                          />
                          <AvatarFallback>
                            {user?.username.slice(2).toString() || "??"}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                    )}
                  </div>
                ))}

            <div className=" w-full h-1 bottom-0" ref={bottomChat} />
          </ScrollArea>

          <div className="p-4 bg-white border-t">
            <div className="flex flex-col gap-2">
              <Textarea
                placeholder="Write message..."
                value={message}
                className="min-h-[100px] resize-none border-none bg-[#f4f2ee] focus-visible:ring-0 focus-visible:ring-offset-0 p-4"
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyPress}
              />
              <div className="flex justify-end items-center">
                <Button
                  onClick={handleSubmit}
                  className="bg-[#0a66c2] hover:bg-[#004182] text-white"
                >
                  Send
                </Button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="w-full h-full flex justify-center items-center">
          <h1 className="text-2xl font-bold text-[#000000]/60">
            Choose People to mesage
          </h1>
        </div>
      )}
    </div>
  );
}
