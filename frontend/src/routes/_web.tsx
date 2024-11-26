import { client } from "@/lib/client";
import { useQuery } from "@tanstack/react-query";
import { Outlet } from "react-router";

export default function Layout() {
  const query = useQuery({
    queryKey: ["self"],
    queryFn: client.users.self.bind(client.users),
  });

  return (
    <div className="flex flex-col  items-center min-h-screen w-full pt-10">
      <div className="absolute bg-blue-400 top-0 left-0 right-0">
        ini navbar {query.isSuccess ? " ini udah login" : ""}
      </div>
      <Outlet />
    </div>
  );
}
