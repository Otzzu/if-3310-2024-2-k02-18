import { SelfBodyRes } from "@/api";
import Navbar from "@/components/navbar";

import { Outlet, useOutletContext } from "react-router";

export default function Layout() {
  const { user }: { user: SelfBodyRes["body"] } = useOutletContext();
  // console.log("tes1", user);
  return (
    <div className="flex flex-col bg-[#f3f2ef]  items-center min-h-screen w-full pt-20">
      <Navbar data={user} />
      <div className="flex justify-center items-center w-full max-w-[1100px]">
        <Outlet context={{ user }} />
      </div>
    </div>
  );
}
