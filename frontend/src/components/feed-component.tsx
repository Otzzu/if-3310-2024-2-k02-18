import { GetFeedsBodyRes } from "@/api";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import placeholder from "@/assets/user.png";
import { cn, formatDateTime } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { useMutation } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import { EditPostDialog } from "./edit-feed-dialog";
import { useState } from "react";
import { DeleteConfirmationDialog } from "./delete-confirmation-dialog";
import { NavLink } from "react-router";

export default function FeedComponent({
  userFullName,
  userUsername,
  userProfile,
  content,
  updatedAt,
  createdAt,
  userId,
  id,
  isClickable = true,
}: GetFeedsBodyRes["body"]["data"][0] & { isClickable?: boolean }) {
  const { user } = useAuth();
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalConOpen, setModalConOpen] = useState<boolean>(false);

  const deletePost = useMutation({
    mutationFn: client.feed.deleteFeed.bind(client.feed),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["feeds"] });
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["profile", { id: user?.id }] });

    },
  });

  const handleOnDelete = async () => {
    if (id) {
      try {
        await deletePost.mutateAsync({ postId: id });
      } catch (error) {}
    }
  };

  return (
    <div className="border-b-2 py-4 w-full">
      {user && (
        <>
          <EditPostDialog
            user={user}
            oldContent={content || ""}
            id={id}
            open={modalOpen}
            setOpen={setModalOpen}
          />
          <DeleteConfirmationDialog
            title="Delete this post?"
            desc="Are you sure you want to delete this post? This action cannot be
            undone."
            buttonText="Delete"
            onDelete={handleOnDelete}
            open={modalConOpen}
            setOpen={setModalConOpen}
          />
        </>
      )}
      <div className="flex flex-row items-center justify-between">
        <div className="flex items-center  gap-3 mb-2">
          <Avatar>
            <AvatarImage src={userProfile || placeholder} alt="foto-profile" />
            <AvatarFallback>
              {userUsername?.slice(0, 2).toUpperCase() || "UN"}
            </AvatarFallback>
          </Avatar>
          <div className="cursor-pointer">
            <NavLink
              to={`/profile/${userId}`}
              className="font-semibold text-md cursor-pointer hover:text-linkedinBlue hover:underline"
            >
              {userFullName}
            </NavLink>
            <p className="text-sm text-gray-500">
              {!updatedAt
                ? formatDateTime(createdAt!)
                : formatDateTime(updatedAt)}
            </p>
          </div>
        </div>
        <div>
          {userId === user?.id && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-gray-100 rounded-full h-8 w-8"
                >
                  <MoreHorizontal className="h-5 w-5" />
                  <span className="sr-only">More options</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-[280px] p-1"
                sideOffset={5}
              >
                <>
                  <DropdownMenuItem
                    onClick={() => setModalConOpen(true)}
                    className="flex items-center gap-3 px-3 py-2.5 cursor-pointer focus:bg-gray-100"
                  >
                    <Trash2 className="h-[18px] w-[18px]" />
                    <span className="text-[15px]">Delete Post</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setModalOpen(true)}
                    className="flex items-center gap-3 px-3 py-2.5 cursor-pointer focus:bg-gray-100"
                  >
                    <Pencil className="h-[18px] w-[18px]" />
                    <span className="text-[15px]">Edit Post</span>
                  </DropdownMenuItem>
                </>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
      <div
        className={cn("mb-2", isClickable && "line-clamp-3")}
        dangerouslySetInnerHTML={{ __html: content || "" }}
      ></div>
      {isClickable && (
        <div className="flex flex-row items-center justify-end">
          <NavLink
            to={`/feed/${id}`}
            className="text-linkedinBlue sm:text-base text-sm border border-linkedinBlue hover:border-linkedinBlueHover py-1.5 px-4  hover:bg-[#dbeafe] hover:text-linkedinBlueHover rounded-full transition font-medium"
          >
            See More
          </NavLink>
        </div>
      )}
    </div>
  );
}
