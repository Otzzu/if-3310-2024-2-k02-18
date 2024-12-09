import { useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { User } from "@/hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import FadeLoader from "react-spinners/FadeLoader";
import { GetProfileBodyRes } from "@/api";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import placeholderImg from "@/assets/user.png";

const allowedMimeTypes = ["image/jpeg", "image/png", "image/jpg"];
const formSchema = z.object({
  username: z
    .string()
    .min(1)
    .refine((val) => !isEmail(val), {
      message: "Username tidak boleh berupa email",
    }),
  fullName: z.string().min(1),
  photo: z.union([
    z.string(),
    z
      .instanceof(File)
      .refine((file) => file.size <= 5 * 1024 * 1024, {
        message: "File size must be less than or equal to 5MB",
      })
      .refine((file) => allowedMimeTypes.includes(file.type), {
        message: "Only .jpg, .jpeg, and .png file types are allowed",
      }),
  ]),
});

const isEmail = (str: string) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(str);
};

export function EditProfileDialog({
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
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: oldData.fullName || "",
      photo: oldData.profile_photo || "",
      username: oldData.username || "",
    },
  });

  const editProfile = useMutation({
    mutationFn: client.profile.updateProfile.bind(client.profile),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["self"] });
    },
    onError: () => {
      form.setError("fullName", { message: "Error went update profile" });
      form.setError("photo", { message: "Error went update profile" });
      form.setError("username", { message: "Error went update profile" });
    },
  });

  const handleOnSubmit = async (data: z.infer<typeof formSchema>) => {
    if (data) {
      try {
        await editProfile.mutateAsync({
          userId: user.id,
          formData: {
            name: data.fullName || "",
            profile_photo: data.photo || "",
            skills: oldData.skills || "",
            username: data.username || "",
            work_history: oldData.work_history || "",
          },
        });
        setOpen(false);
      } catch (error) {}
    }
  };

  useEffect(() => {
    if (!open) {
      form.setValue("fullName", oldData.fullName || "");
      form.setValue("username", oldData.username || "");
      form.setValue("photo", oldData.profile_photo || "");
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[600px] bg-white">
        <DialogHeader className="flex flex-row items-start justify-between border-b-2 pb-4">
          <div className="flex items-start gap-3">
            <h1 className="text-black font-bold text-lg">Update Profile</h1>
          </div>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleOnSubmit)}
            className="flex flex-col w-full gap-4"
          >
            <div className="py-4 flex flex-col justify-center items-center w-full">
              {editProfile.isPending ? (
                <FadeLoader />
              ) : (
                <>
                  <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                          <Input placeholder="Your username..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />{" "}
                  <FormField
                    control={form.control}
                    name="photo"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormLabel>Profile Photo</FormLabel>
                        <FormControl>
                          <div className="flex w-full flex-row gap-3 items-center border-gray-400 rounded-lg">
                            {typeof field.value === "string" && (
                              <div className="group relative w-32 h-32 border border-gray-400 rounded-lg">
                                <div
                                  className="absolute cursor-pointer hidden group-hover:flex z-10 inset-0 w-full h-full  bg-gray-500/30 rounded-lg justify-center items-center"
                                  onClick={() => field.onChange("")}
                                >
                                  Delete
                                </div>
                                <img
                                  src={field.value || placeholderImg}
                                  alt="User's profile photo"
                                  className="w-full h-full z-0"
                                />
                              </div>
                            )}
                            {field.value instanceof File && (
                              <div className="relative w-32 h-32 border border-gray-400 rounded-lg">
                                <div
                                  className="absolute cursor-pointer hidden group-hover:flex z-10 inset-0 w-full h-full  bg-gray-500/30 rounded-lg justify-center items-center"
                                  onClick={() => field.onChange("")}
                                >
                                  Delete
                                </div>
                                <img
                                  src={URL.createObjectURL(field.value)}
                                  alt="Uploaded profile photo preview"
                                  className="w-full h-full"
                                />
                              </div>
                            )}
                            <Input
                              ref={fileInputRef}
                              className="hidden"
                              type="file"
                              placeholder="Your photo..."
                              onChange={(e) =>
                                field.onChange(e.target.files?.[0])
                              }
                            />
                            <div className="w-full flex justify-center items-center h-32 border border-gray-400 rounded-lg">
                              <Button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="bg-linkedinBlue hover:bg-linkedinBlueHover"
                              >
                                Upload photo
                              </Button>
                            </div>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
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
                className="bg-linkedinBlue text-md disabled:bg-[#e8e8e8] disabled:opacity-100 rounded-full disabled:text-[#a2a2a2] hover:bg-linkedinBlueHover text-white"
              >
                Save
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
