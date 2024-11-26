import Navbar from "@/components/navbar";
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
      <Navbar data={query.isSuccess ? query.data.body : undefined} />
      <Outlet />
    </div>
  );
}
