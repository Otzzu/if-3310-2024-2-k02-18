import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { User } from "@/hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import FadeLoader from "react-spinners/FadeLoader";
import TextEditor from "./text-editor";
import { GetProfileBodyRes } from "@/api";

export function EditWorkHistoryDialog({
  user,
  oldData,
  open,
  setOpen,
}: {
  user: User;
  oldData: GetProfileBodyRes["body"];
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const [data, setData] = useState(oldData.work_history || "");

  const editProfile = useMutation({
    mutationFn: client.profile.updateProfile.bind(client.profile),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["self"] });
    },
  });

  const handleOnSubmit = async () => {
    if (data.trim()) {
      try {
        await editProfile.mutateAsync({
          userId: user.id,
          formData: {
            name: oldData.fullName || "",
            profile_photo: oldData.profile_photo || "",
            skills: oldData.skills || "",
            username: oldData.username || "",
            work_history: data,
          },
        });
        setOpen(false);
      } catch (error) {
        setData(oldData.work_history || "");
      }
    }
  };

  useEffect(() => {
    if (!open) {
      setData(oldData.work_history || "");
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[600px] bg-[#F3F2EF]">
        <DialogHeader className="flex flex-row items-start justify-between border-b-2 pb-4">
          <div className="flex items-start gap-3">
            <h1 className="text-black font-bold text-lg">
              Update Work History
            </h1>
          </div>
        </DialogHeader>
        <div className="py-4 flex flex-col justify-center items-center w-full">
          {editProfile.isPending ? (
            <FadeLoader />
          ) : (
            <TextEditor
              placeholder="What do you want to talk about?"
              value={data}
              setValue={setData}
            />
          )}
          {editProfile.isError && (
            <p className="text-m w-full text-left text-[#cb112d]">
              Something went wrong went update a profile!!!
            </p>
          )}
        </div>
        <div className="flex items-center justify-end gap-4 border-t pt-4">
          <Button
            type="submit"
            disabled={!data.trim()}
            onClick={handleOnSubmit}
            className="bg-linkedinBlue text-md disabled:bg-[#e8e8e8] disabled:opacity-100 rounded-full disabled:text-[#a2a2a2] hover:bg-linkedinBlueHover text-white"
          >
            Save
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
