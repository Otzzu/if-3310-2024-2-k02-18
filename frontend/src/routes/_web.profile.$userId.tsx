import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Footer from "@/components/ui/footer";
import { Pencil, PlusIcon } from "lucide-react";
import { useEffect, useState } from "react";
import FeedComponent from "@/components/feed-component";
import { AddPostDialog } from "@/components/add-feed-dialog";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery } from "@tanstack/react-query";
import { NavLink, useNavigate, useParams } from "react-router";
import { client, queryClient } from "@/lib/client";
import FadeLoader from "react-spinners/FadeLoader";
import placeholder from "@/assets/user.png";
import linkedinBG from "@/assets/linkedinBG.svg";
import { EditSkillsDialog } from "@/components/edit-skills-dialog";
import { EditWorkHistoryDialog } from "@/components/edit-work-history";
import { EditProfileDialog } from "@/components/edit-profile-dialog";

export default function Profile() {
  const { user } = useAuth();
  const param = useParams();
  const navigate = useNavigate();

  // console.log("tes");

  const getProfile = useQuery({
    queryKey: ["profile", { id: Number.parseInt(param.userId!) }],
    queryFn: async () => {
      return await client.profile.getProfile({
        userId: Number.parseInt(param.userId!),
      });
    },
    retry: 2,
    enabled: !!param.userId,
  });

  const checkConn = useQuery({
    queryKey: ["check-conn", { id: Number.parseInt(param.userId!) }],
    queryFn: async () => {
      return await client.connection.checkConnection({
        userId: Number.parseInt(param.userId!),
      });
    },
    retry: 2,
    enabled:
      !!param.userId && !!user && user.id !== Number.parseInt(param.userId),
  });

  const connect = useMutation({
    mutationFn: client.connection.makeConnection.bind(client.connection),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["check-conn"] });
    },
  });
  const unconnect = useMutation({
    mutationFn: client.connection.deleteConnection.bind(client.connection),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["check-conn"] });
    },
  });

  const [addPostModalOpen, setAddPostModalOpen] = useState(false);
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [workModalOpen, setWorkModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const handleConnect = async () => {
    try {
      if (getProfile.data) {
        await connect.mutateAsync({
          requestBody: {
            conn_user_id: getProfile.data.body.id,
          },
        });
      }
    } catch (err) {}
  };

  const handleUnconnect = async () => {
    try {
      if (getProfile.data) {
        await unconnect.mutateAsync({
          requestBody: {
            conn_user_id: getProfile.data.body.id,
          },
        });
      }
    } catch (err) {}
  };

  useEffect(() => {
    if (getProfile.isError) {
      navigate("/users");
      return;
    }

    if (checkConn.isError) {
      navigate("/users");
      return;
    }
  }, [getProfile.status, checkConn.status]);

  return (
    <>
      {getProfile.isPending && checkConn.isPending ? (
        <div className="w-full min-h-screen flex justify-center items-center">
          <FadeLoader />
        </div>
      ) : (
        <div className="w-full space-y-4 mb-5">
          {user &&
            param.userId &&
            user.id === Number.parseInt(param.userId) &&
            getProfile.data && (
              <EditSkillsDialog
                open={skillModalOpen}
                setOpen={setSkillModalOpen}
                user={user}
                oldData={getProfile.data.body}
              />
            )}

          {user &&
            param.userId &&
            user.id === Number.parseInt(param.userId) &&
            getProfile.data && (
              <EditWorkHistoryDialog
                open={workModalOpen}
                setOpen={setWorkModalOpen}
                user={user}
                oldData={getProfile.data.body}
              />
            )}

          {user &&
            param.userId &&
            user.id === Number.parseInt(param.userId) &&
            getProfile.data && (
              <EditProfileDialog
                open={profileModalOpen}
                setOpen={setProfileModalOpen}
                user={user}
                oldData={getProfile.data.body}
              />
            )}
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
          <Card className="flex flex-col pb-6">
            <div
              className="h-32 relative rounded-t-lg"
              style={{
                backgroundImage: `url(${linkedinBG})`,
                backgroundSize: "100%",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              {getProfile.isSuccess && (
                <Avatar className="absolute -bottom-12 left-8 w-24 h-24 border-4 border-white">
                  <AvatarImage
                    src={getProfile.data.body.profile_photo || placeholder}
                    alt="Profile picture"
                  />
                  <AvatarFallback>
                    {getProfile.data.body.username?.slice(0, 2).toUpperCase() ||
                      "UN"}
                  </AvatarFallback>
                </Avatar>
              )}
            </div>

            {getProfile.isSuccess && (
              <CardHeader className="relative pt-16 pb-4">
                {user &&
                  param.userId &&
                  user.id === Number.parseInt(param.userId) && (
                    <div
                      className="cursor-pointer absolute right-5 top-5"
                      onClick={() => setProfileModalOpen(true)}
                    >
                      <Pencil className="h-5 w-5" />
                    </div>
                  )}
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
                <span className="font-medium text-linkedinBlue">
                  {getProfile.data.body.connection_count}
                </span>
                <span className="font-medium text-linkedinBlue">
                  {" "}
                  Connections
                </span>
              </CardContent>
            )}
            <div className="flex px-6 flex-wrap items-center gap-4">
              {user &&
                checkConn.isSuccess &&
                checkConn.data.body === "CONNECT" && (
                  <>
                    <Button
                      onClick={handleUnconnect}
                      className="text-white text-md bg-linkedinBlue hover:bg-linkedinBlueHover rounded-full"
                    >
                      Unconnect
                    </Button>
                    <Button
                      onClick={() => navigate(`/messaging/${param.userId}`)}
                      className="text-linkedinBlue  text-md border bg-transparent border-linkedinBlue hover:border-linkedinBlueHover hover:text-linkedinBlueHover hover:bg-[#ebf4fd] rounded-full"
                    >
                      Message
                    </Button>
                  </>
                )}
              {user &&
                checkConn.isSuccess &&
                checkConn.data.body === "UNCONNECT" && (
                  <>
                    <Button
                      onClick={handleConnect}
                      className="text-white text-md bg-linkedinBlue hover:bg-linkedinBlueHover rounded-full"
                    >
                      Connect
                    </Button>
                  </>
                )}
              {param.userId &&
                user &&
                user.id !== Number.parseInt(param.userId) &&
                checkConn.isSuccess &&
                checkConn.data.body === "PENDING" && (
                  <>
                    <p className="text-black font-bold text-md">
                      Connection Request Has Beed Sent
                    </p>
                  </>
                )}
              {user &&
                param.userId &&
                user.id === Number.parseInt(param.userId) &&
                getProfile.data && (
                  <>
                    <NavLink
                      to="/connectionreq"
                      className="text-white px-4 py-1.5 text-md bg-linkedinBlue hover:bg-linkedinBlueHover transition rounded-full font-medium"
                    >
                      Connection Request
                    </NavLink>
                  </>
                )}
              {param.userId && (
                <NavLink
                  to={`/connection/${param.userId}`}
                  className="text-linkedinBlue border border-linkedinBlue hover:border-linkedinBlueHover py-1.5 px-4  hover:bg-[#dbeafe] hover:text-linkedinBlueHover rounded-full transition font-medium"
                >
                  {user?.id === Number.parseInt(param.userId) && "My"}{" "}
                  Connections
                </NavLink>
              )}
            </div>
          </Card>

          {getProfile.isSuccess &&
            ((checkConn.isSuccess && checkConn.data.body === "CONNECT") ||
              user?.id === getProfile.data.body.id) && (
              <Card>
                <CardHeader className="border-b">
                  <div className="flex">
                    <h3 className="text-xl font-semibold flex-1">
                      Recent Posts
                    </h3>
                    {user && param.userId && user.id === Number.parseInt(param.userId) && (
                      <Button
                        className="cursor-pointer flex-2"
                        size="icon"
                        variant="ghost"
                        onClick={() => setAddPostModalOpen(true)}
                      >
                        <PlusIcon className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 pb-0">
                  <div className="space-y-4">
                    {getProfile.data?.body?.relevant_posts?.map((post) => (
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
                {user &&
                  param.userId &&
                  user.id === Number.parseInt(param.userId) && (
                    <Button
                      className="cursor-pointer flex-2"
                      size="icon"
                      variant="ghost"
                      onClick={() => setWorkModalOpen(true)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  )}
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
                {user &&
                  param.userId &&
                  user.id === Number.parseInt(param.userId) && (
                    <Button
                      className="flex-2"
                      size="icon"
                      variant="ghost"
                      onClick={() => setSkillModalOpen(true)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  )}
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
      )}
    </>
  );
}
