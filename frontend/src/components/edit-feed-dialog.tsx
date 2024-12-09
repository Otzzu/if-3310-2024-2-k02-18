import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "@/hooks/useAuth";
import placeholder from "@/assets/user.png";
import { useMutation } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import FadeLoader from "react-spinners/FadeLoader";
import TextEditor from "./text-editor";

export function EditPostDialog({
  user,
  oldContent,
  id,
  open,
  setOpen,
}: {
  user: User;
  oldContent: string;
  id: number | null;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const [content, setContent] = useState(oldContent);

  const editFeed = useMutation({
    mutationFn: client.feed.updateFeed.bind(client.feed),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["feeds"] });
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["profile", { id: user.id }] });

    },
  });

  const handleOnSubmit = async () => {
    if (content.trim() && id) {
      try {
        await editFeed.mutateAsync({
          requestBody: {
            content,
          },
          postId: id,
        });

        setOpen(false);
      } catch (error) {}
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[600px] bg-white">
        <DialogHeader className="flex flex-row items-start justify-between border-b-2 pb-4">
          <div className="flex items-start gap-3">
            <Avatar className="h-12 w-12 border">
              <AvatarImage src={user.profilePhotoPath || placeholder} />
              <AvatarFallback>
                {user.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                <span className="font-semibold">{user.fullName}</span>
                <ChevronDown className="h-4 w-4" />
              </div>
              <div className="text-sm text-muted-foreground">
                Post to All Connection
              </div>
            </div>
          </div>
        </DialogHeader>
        <div className="py-4 flex flex-col justify-center items-center w-full">
          {editFeed.isPending ? (
            <FadeLoader />
          ) : (
            <TextEditor
              placeholder="What do you want to talk about?"
              value={content}
              setValue={setContent}
            />
          )}
          {editFeed.isError && (
            <p className="text-m w-full text-left text-[#cb112d]">
              Something went wrong went make a post!!!
            </p>
          )}
        </div>
        <div className="flex items-center justify-end gap-4 border-t pt-4">
          <Button
            type="submit"
            disabled={!content.trim()}
            onClick={handleOnSubmit}
            className="bg-linkedinBlue text-md disabled:bg-[#e8e8e8] disabled:opacity-100 rounded-full disabled:text-[#a2a2a2] hover:bg-linkedinBlueHover text-white"
          >
            Post
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
