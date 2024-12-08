import { GetUserConnReqBodyRes } from "@/api";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import placeholder from "@/assets/user.png";
import { useMutation } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import { DeleteConfirmationDialog } from "./delete-confirmation-dialog";
import { useState } from "react";
import { formatDateTime } from "@/lib/utils";
import { NavLink } from "react-router";

export function ConnReqCard({
  email,
  fullName,
  id,
  profilePhotoPath,
  username,
  connReqCreatedAt,
}: GetUserConnReqBodyRes["body"]["connection_req"][0]) {
  const [open, setOpen] = useState(false);
  const accept = useMutation({
    mutationFn: client.connection.acceptConnection.bind(client.connection),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["conn-req"] });
    },
  });

  const reject = useMutation({
    mutationFn: client.connection.rejectConnection.bind(client.connection),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["conn-req"] });
    },
  });

  const handleAcc = async () => {
    try {
      await accept.mutateAsync({ requestBody: { from_id: id } });
    } catch (error) {}
  };

  const handleRej = async () => {
    try {
      await reject.mutateAsync({ requestBody: { from_id: id } });
    } catch (error) {}
  };

  return (
    <div className="border-b pb-2 last:border-b-0">
      <DeleteConfirmationDialog
        title="Reject this connection request?"
        desc="Are you sure you want to reject this connection request? This action cannot be undone."
        buttonText="Reject"
        onDelete={handleRej}
        open={open}
        setOpen={setOpen}
      />
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-3">
          <Avatar className="w-16 h-16">
            <AvatarImage
              src={profilePhotoPath || placeholder}
              alt="photo profile"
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
            <p className="text-gray-500 text-sm">{username}</p>
            <p className="text-gray-500 text-sm">{email}</p>
            <p className="text-gray-500 text-sm">
              {formatDateTime(connReqCreatedAt)}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setOpen(true)}
            className="text-gray-600 bg-transparent shadow-none py-2 px-4 rounded-full hover:bg-gray-200 transition font-medium"
          >
            Ignore
          </Button>
          <Button
            onClick={handleAcc}
            className="text-blue-600 border bg-transparent border-linkedinBlue py-2 px-4 rounded-full hover:bg-blue-600 hover:text-white transition font-medium"
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
