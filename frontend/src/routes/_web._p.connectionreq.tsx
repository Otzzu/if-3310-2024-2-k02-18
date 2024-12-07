import { Card, CardContent, CardHeader } from "@/components/ui/card";
import ProfileCard from "@/components/profile-card";
import { useAuth } from "@/hooks/useAuth";
import { ConnReqCard } from "@/components/conn-req-card";
import { useQuery } from "@tanstack/react-query";
import { client } from "@/lib/client";

export default function HomePage() {
  const { user } = useAuth();

  const getConnReq = useQuery({
    queryKey: ["conn-req"],
    queryFn: async () => {
      return await client.users.getUserConnectionReqs();
    },
    enabled: !!user,
  });

  return (
    <div className="w-full">
      <div className="w-full flex flex-col md:flex-row gap-4">
        {user && <ProfileCard {...user} />}
        <div className="flex-1">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Connection Requests</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {!getConnReq.isPending &&
                  getConnReq.isSuccess &&
                  getConnReq.data &&
                  getConnReq.data.body.connection_req.length > 0 &&
                  getConnReq.data.body.connection_req.map((item) => (
                    <ConnReqCard key={item.id} {...item} />
                  ))}

                {!getConnReq.isPending &&
                  getConnReq.isSuccess &&
                  getConnReq.data &&
                  getConnReq.data.body.connection_req.length === 0 && (
                    <div className="w-full flex justify-center items-center h-32 text-gray-400 text-xl">
                      No Connection Request
                    </div>
                  )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
