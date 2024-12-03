import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/ui/footer";
import { Pencil, Trash, ArrowRight, PlusIcon } from "lucide-react";
import { useState } from "react";
import FeedComponent from "@/components/feed-component";
import { AddPostDialog } from "@/components/add-feed-dialog";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import { client } from "@/lib/client";
import FadeLoader from "react-spinners/FadeLoader";
import placeholder from "@/assets/user.png";

export default function Profile() {
  const { user } = useAuth();
  const param = useParams();
  const navigate = useNavigate();

  console.log("tes");

  const getProfile = useQuery({
    queryKey: ["profile", { id: Number.parseInt(param.userId!) }],
    queryFn: async () => {
      return await client.profile.getProfile({
        userId: Number.parseInt(param.userId!),
      });
    },
    enabled: !!param.userId,
  });

  const checkConn = useQuery({
    queryKey: ["check-conn", { id: Number.parseInt(param.userId!) }],
    queryFn: async () => {
      return await client.connection.checkConnection({
        userId: Number.parseInt(param.userId!),
      });
    },
    enabled: !!param.userId && !!user && user.id !== Number.parseInt(param.userId),
  });

  const [addPostModalOpen, setAddPostModalOpen] = useState(false);

  const onAddPostClick = () => {
    setAddPostModalOpen(true);
  };

  if (getProfile.isPending && checkConn.isPending) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center">
        <FadeLoader />
      </div>
    );
  }

  if (getProfile.isError) {
    navigate("/");
    return;
  }

  if (checkConn.isError) {
    navigate("/");
    return;
  }

  return (
    <div className="w-full space-y-4 mb-5">
      {getProfile.isSuccess && (
        <AddPostDialog
          user={{
            email: "",
            fullName: getProfile.data.body.fullName || "",
            id: getProfile.data.body.id,
            profilePhotoPath: getProfile.data.body.profile_photo || "",
            username: getProfile.data.body.username || "",
          }}
          open={addPostModalOpen}
          setOpen={setAddPostModalOpen}
        />
      )}
      <Card>
        <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-50 relative">
          {getProfile.isSuccess && (
            <Avatar className="absolute -bottom-12 left-8 w-24 h-24 border-4 border-white">
              <AvatarImage
                src={getProfile.data.body.profile_photo || placeholder}
                alt="Profile picture"
              />
              <AvatarFallback>
                {getProfile.data.body.username?.slice(2).toUpperCase() || "UN"}
              </AvatarFallback>
            </Avatar>
          )}
        </div>

        {getProfile.isSuccess && (
          <CardHeader className="pt-16 pb-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold">
                {getProfile.data.body.fullName}
              </h2>
              <p className="text-muted-foreground">
                {getProfile.data.body.username}
              </p>
            </div>
          </CardHeader>
        )}

        {getProfile.isSuccess && (
          <CardContent>
            <div>
              <span className="font-medium text-linkedinBlue">
                {getProfile.data.body.connection_count}
              </span>
              <span className="text-linkedinBlue"> Connections</span>
            </div>
          </CardContent>
        )}
      </Card>

      {getProfile.isSuccess &&
        ((checkConn.isSuccess && checkConn.data.body === "CONNECT") ||
          user?.id === getProfile.data.body.id) && (
          <Card>
            <CardHeader>
              <div className="flex">
                <h3 className="text-xl font-semibold flex-1">Recent Posts</h3>
                <Button
                  className="flex-2"
                  size="icon"
                  variant="ghost"
                  onClick={onAddPostClick}
                >
                  <PlusIcon className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 pb-0">
              <div className="space-y-4">
                {getProfile.data.body.relevant_posts.map((post) => (
                  <FeedComponent
                    key={post.id}
                    {...{
                      id: post.id,
                      content: post.content,
                      createdAt: post.createdAt,
                      updatedAt: post.updatedAt,
                      userId: post.userId,
                      userEmail: "",
                      userFullName: getProfile.data.body.fullName || "",
                      userProfile: getProfile.data.body.profile_photo || "",
                      userUsername: getProfile.data.body.username || "",
                    }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      <Card>
        <CardHeader>
          <div className="flex">
            <h3 className="text-xl font-semibold flex-1">Work History</h3>
            <Button
              className="flex-2"
              size="icon"
              variant="ghost"
              onClick={() => onAddPostClick()}
            >
              <Pencil className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div
            dangerouslySetInnerHTML={{
              __html: getProfile.data?.body.work_history || "",
            }}
          ></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex">
            <h3 className="text-xl font-semibold flex-1">Skills</h3>
            <Button
              className="flex-2"
              size="icon"
              variant="ghost"
              onClick={() => onAddPostClick()}
            >
              <PlusIcon className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            dangerouslySetInnerHTML={{
              __html: getProfile.data?.body.skills || "",
            }}
          ></div>
        </CardContent>
      </Card>

      <Footer />
    </div>
  );
}
