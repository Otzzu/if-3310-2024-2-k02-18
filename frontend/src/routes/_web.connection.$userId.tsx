import { ConnCard } from "@/components/conn-card";
import ProfileCard from "@/components/profile-card";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { client } from "@/lib/client";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import FadeLoader from "react-spinners/FadeLoader";

export default function ConnectionPage() {
  const param = useParams();
  const navigate = useNavigate();
  const getUserConn = useQuery({
    queryKey: ["user-conn", { id: param.userId! }],
    queryFn: async () => {
      return await client.users.getUserConnections({
        userId: Number.parseInt(param.userId!),
      });
    },
    enabled: !!param.userId,
    retry: 2,
  });

  useEffect(() => {
    if (getUserConn.isError) {
      navigate("/users");
      return;
    }
  }, [getUserConn.status]);

  return (
    <div className="w-full">
      <div className="w-full flex flex-col md:flex-row gap-4">
        {!getUserConn.isPending &&
          getUserConn.isSuccess &&
          getUserConn.data && (
            <ProfileCard
              {...{
                email: getUserConn.data.body.email,
                fullName: getUserConn.data.body.fullName,
                id: getUserConn.data.body.id,
                profilePhotoPath: getUserConn.data.body.profilePhotoPath,
                username: getUserConn.data.body.username,
              }}
            />
          )}

        <div className="flex-1">
          {getUserConn.isPending && (
            <div className="w-full h-56 flex justify-center items-center bg-white round-md shadow-md">
              <FadeLoader />
            </div>
          )}
          {!getUserConn.isPending &&
            getUserConn.isSuccess &&
            getUserConn.data && (
              <Card>
                <CardHeader>
                  <div className="">
                    <span className="text-xl font-semibold">
                      {getUserConn.data.body.user_connection.length}
                    </span>
                    <span className="text-xl font-semibold"> Connections</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {getUserConn.data.body.user_connection.length > 0 &&
                      getUserConn.data.body.user_connection.map((item) => (
                        <ConnCard
                          key={item.id}
                          {...item}
                          paramId={Number.parseInt(param.userId!)}
                        />
                      ))}
                    {getUserConn.data.body.user_connection.length === 0 && (
                      <div className="w-full flex text-gray-500 text-xl justify-center items-center h-32">
                        No Connection
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
        </div>
      </div>
    </div>
  );
}
