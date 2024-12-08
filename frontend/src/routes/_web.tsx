
import Navbar from "@/components/navbar";

import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="flex flex-col bg-[#f3f2ef]  items-center min-h-screen w-full pt-16 sm:pt-20">
      <Navbar />
      <div className="flex justify-center items-center w-full max-w-[1100px] px-4 sm:px-0">
        <Outlet />
      </div>
    </div>
  );
}
