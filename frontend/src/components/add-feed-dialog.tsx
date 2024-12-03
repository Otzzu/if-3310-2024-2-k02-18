import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "@/hooks/useAuth";
import placeholder from "@/assets/user.png";
import { useMutation } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import FadeLoader from "react-spinners/FadeLoader";

export function AddPostDialog({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState("");

  const postFeed = useMutation({
    mutationFn: client.feed.createFeed.bind(client.feed),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["feeds"] });
    },
  });

  const handleOnSubmit = async () => {
    if (content.trim()) {
      try {
        await postFeed.mutateAsync({
          requestBody: {
            content,
          },
        });

        setOpen(false);
        setContent("");
      } catch (error) {}
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="bg-white w-full flex flex-row items-center justify-start py-6 px-6 text-md hover:bg-gray-100 rounded-full border border-[#aaaaaa]"
        >
          Start a post
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-[#F3F2EF]">
        <DialogHeader className="flex flex-row items-start justify-between border-b-2 pb-4">
          <div className="flex items-start gap-3">
            <Avatar className="h-12 w-12 border">
              <AvatarImage src={user.profilePhotoPath || placeholder} />
              <AvatarFallback>
                {user.username.slice(2).toUpperCase()}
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
          {postFeed.isPending ? (
            <FadeLoader />
          ) : (
            <Textarea
              placeholder="What do you want to talk about?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[200px] resize-none"
            />
          )}
          {postFeed.isError && (
            <p className="text-m w-full text-left text-[#cb112d]">
              Something went wrong wnet make a post!!!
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
