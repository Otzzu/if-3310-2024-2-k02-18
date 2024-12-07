import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { useQuery } from "@tanstack/react-query";
import { client } from "@/lib/client";
import FadeLoader from "react-spinners/FadeLoader";
import { ConnCard } from "./conn-card";

export function ConnDialog({
  userId,
  open,
  setOpen,
}: {
  userId: number;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const getUserConn = useQuery({
    queryKey: ["user-conn", { id: userId }],
    queryFn: async () => {
      return await client.users.getUserConnections({
        userId: userId,
      });
    },
    retry: 2,
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[600px] bg-[#F3F2EF]">
        <DialogHeader className="flex flex-row items-start justify-between border-b-2 pb-4">
          <div className="flex items-start gap-3">
            <h1 className="text-black font-bold text-lg">My Connection</h1>
          </div>
        </DialogHeader>
        <div className="py-4 flex flex-col justify-center items-center w-full">
          {getUserConn.isPending && (
            <div className="w-full h-56 flex justify-center items-center bg-white round-md shadow-md">
              <FadeLoader />
            </div>
          )}
          {!getUserConn.isPending &&
            getUserConn.isSuccess &&
            getUserConn.data &&
            getUserConn.data.body.user_connection.length > 0 &&
            getUserConn.data.body.user_connection.map((item) => (
              <ConnCard
                key={item.id}
                {...item}
                paramId={userId}
                closeModal
                setClose={() => setOpen(false)}
              />
            ))}
          {!getUserConn.isPending &&
            getUserConn.isSuccess &&
            getUserConn.data &&
            getUserConn.data.body.user_connection.length === 0 && (
              <div className="w-full flex text-gray-500 text-xl justify-center items-center h-32">
                No Connection
              </div>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
