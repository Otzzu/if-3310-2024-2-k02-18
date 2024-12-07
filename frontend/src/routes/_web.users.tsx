import { useCallback, useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { UserCard } from "@/components/users-card";
import { useQuery } from "@tanstack/react-query";
import { client } from "@/lib/client";
import { useLocation, useNavigate } from "react-router";
import _ from "lodash";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const getUsers = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      return await client.users.getUsers({ query: query });
    },
  });

  const hanldeSeachChange = useCallback(
    _.debounce(() => {
      getUsers.refetch();
    }, 500),
    []
  );

  const handleChange = (value: string) => {
    setQuery(value);
    navigate(`?q=${value}`, { replace: true });
  };

  useEffect(() => {
    hanldeSeachChange();
  }, [query]);

  useEffect(() => {
    if (query.length === 0) {
      const searchParams = new URLSearchParams(location.search);
      const queryGet = searchParams.get("q");
      if (queryGet) {
        setQuery(queryGet);
      }
    }
  }, [location.search]);

  return (
    <div className="w-full">
      <div className="mx-auto max-w-6xl flex gap-4">
        <div className="flex-1">
          <div className="pb-4 relative">
            <Input
              type="text"
              placeholder="Search for user..."
              value={query}
              onChange={(e) => handleChange(e.target.value)}
              className="border rounded-lg py-6 bg-white text-lg placeholder:text-lg px-4 w-full focus:outline-none focus:ring-2"
            />
          </div>
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Users</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {!getUsers.isPending &&
                  getUsers.isSuccess &&
                  getUsers.data &&
                  getUsers.data.body.length > 0 &&
                  getUsers.data.body.map((item) => (
                    <UserCard key={item.id} {...item} />
                  ))}

                {!getUsers.isPending &&
                  getUsers.isSuccess &&
                  getUsers.data &&
                  getUsers.data.body.length === 0 && (
                    <div className="w-full flex text-gray-500 text-xl justify-center items-center h-60">
                      No Users
                    </div>
                  )}
              </div>
            </CardContent>
          </Card>
          <div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
