import { GetUsersBodyRes } from "@/api";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import placeholder from "@/assets/user.png";
import { NavLink } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import { Button } from "./ui/button";

export function UserCard({
  email,
  fullName,
  id,
  profilePhotoPath,
  username,
}: GetUsersBodyRes["body"][0]) {
  const { user } = useAuth();
  const checkConn = useQuery({
    queryKey: ["check-conn", { id }],
    queryFn: async () => {
      return await client.connection.checkConnection({
        userId: id,
      });
    },
    retry: 2,
    enabled: !!user && user.id !== id,
  });

  const connect = useMutation({
    mutationFn: client.connection.makeConnection.bind(client.connection),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["check-conn"] });
    },
  });

  const handleConnect = async () => {
    try {
      await connect.mutateAsync({
        requestBody: {
          conn_user_id: id,
        },
      });
    } catch (err) {}
  };
  return (
    <div className="border-b pb-2 last:border-b-0">
      <div className="flex items-center justify-between flex-row gap-3 mb-2">
        <div className="flex items-center flex-row gap-3">
          <Avatar>
            <AvatarImage
              src={profilePhotoPath || placeholder}
              alt="profile photo"
            />
            <AvatarFallback>
              {username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <NavLink
              to={`/profile/${id}`}
              className="font-semibold text-md cursor-pointer hover:text-linkedinBlue hover:underline"
            >
              {fullName}
            </NavLink>
            <p className="text-sm text-gray-500">{username}</p>
            <p className="text-sm text-gray-500">{email}</p>
          </div>
        </div>
        <div className="pr-4">
          {user && user.id === id && (
            <div className="font-bold text-md text-gray-500 mr-2">You</div>
          )}
          {user &&
            user.id !== id &&
            !checkConn.isPending &&
            checkConn.isSuccess &&
            checkConn.data &&
            checkConn.data.body === "CONNECT" && (
              <NavLink
                to={`/connection/${id}`}
                className="text-linkedinBlue border border-linkedinBlue hover:border-linkedinBlueHover py-2 px-4  hover:bg-[#dbeafe] hover:text-linkedinBlueHover rounded-full transition font-medium"
              >
                Message
              </NavLink>
            )}

          {user &&
            user.id !== id &&
            !checkConn.isPending &&
            checkConn.isSuccess &&
            checkConn.data &&
            checkConn.data.body === "UNCONNECT" && (
              <Button
                onClick={handleConnect}
                className="text-white text-md bg-linkedinBlue hover:bg-linkedinBlueHover rounded-full"
              >
                Connect
              </Button>
            )}

          {user &&
            user.id !== id &&
            !checkConn.isPending &&
            checkConn.isSuccess &&
            checkConn.data &&
            checkConn.data.body === "PENDING" && (
              <div className="font-bold text-md text-gray-500 mr-2">
                Connection Request Sent
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
