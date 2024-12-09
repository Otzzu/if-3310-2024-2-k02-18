import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NavLink, useNavigate } from "react-router";
import { cn } from "@/lib/utils";
import userTemplate from "@/assets/user.png";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useMutation } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import { useAuth } from "@/hooks/useAuth";
import { setupNotification } from "@/lib/push";
import { useState } from "react";

export default function Navbar() {
  const { user, setUser } = useAuth();
  const NavItems = [
    {
      icon: (
        <div className="w-6 h-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            user-supported-dps="24x24"
            fill="currentColor"
            focusable="false"
          >
            <path d="M23 9v2h-2v7a3 3 0 01-3 3h-4v-6h-4v6H6a3 3 0 01-3-3v-7H1V9l11-7 5 3.18V2h3v5.09z"></path>
          </svg>
        </div>
      ),
      label: "Home",
      href: "/",
    },
    {
      icon: (
        <div className="w-6 h-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            user-supported-dps="24x24"
            fill="currentColor"
            focusable="false"
          >
            <path d="M12 16v6H3v-6a3 3 0 013-3h3a3 3 0 013 3zm5.5-3A3.5 3.5 0 1014 9.5a3.5 3.5 0 003.5 3.5zm1 2h-2a2.5 2.5 0 00-2.5 2.5V22h7v-4.5a2.5 2.5 0 00-2.5-2.5zM7.5 2A4.5 4.5 0 1012 6.5 4.49 4.49 0 007.5 2z"></path>
          </svg>
        </div>
      ),
      label: "Connection",
      href: `/connection/${user?.id}`,
    },
    {
      icon: (
        <div className="w-6 h-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            user-supported-dps="24x24"
            fill="currentColor"
            width="24"
            height="24"
            focusable="false"
          >
            <path d="M16 4H8a7 7 0 000 14h4v4l8.16-5.39A6.78 6.78 0 0023 11a7 7 0 00-7-7zm-8 8.25A1.25 1.25 0 119.25 11 1.25 1.25 0 018 12.25zm4 0A1.25 1.25 0 1113.25 11 1.25 1.25 0 0112 12.25zm4 0A1.25 1.25 0 1117.25 11 1.25 1.25 0 0116 12.25z"></path>
          </svg>
        </div>
      ),
      label: "Messaging",
      href: "/messaging",
    },
    {
      icon: (
        <div className="w-6 h-6 flex justify-center">
          <svg
            className="fill-black/60 group-hover:fill-black"
            height="24"
            width="24"
            version="1.1"
            id="Capa_1"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 60.67 60.67"
            xmlSpace="preserve"
          >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              <g>
                <g>
                  <ellipse
                    cx="30.336"
                    cy="12.097"
                    rx="11.997"
                    ry="12.097"
                  ></ellipse>
                  <path d="M35.64,30.079H25.031c-7.021,0-12.714,5.739-12.714,12.821v17.771h36.037V42.9 C48.354,35.818,42.661,30.079,35.64,30.079z"></path>
                </g>
              </g>
            </g>
          </svg>
        </div>
      ),
      label: "Users",
      href: "/users",
    },
  ];
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const logout = useMutation({
    mutationFn: async () => {
      const subscription = await setupNotification();
      if (subscription) {
        await client.push.logoutPush({
          requestBody: { endpoint: subscription.endpoint },
        });
      }

      return await client.auth.logout();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["self"] });
      setUser(null);
    },
  });
  // console.log("nav", user);

  const handleLogout = async () => {
    try {
      await logout.mutateAsync();
      if (open) {
        setOpen(false);
      }
      navigate("/users");
    } catch (err) {}
  };
  return (
    <nav className="border-b border-[#00000020] bg-white fixed top-0 left-0 right-0 z-50">
      <div className="max-w-[1100px] w-full flex items-center justify-between px-4 py-3 md:py-0 mx-auto">
        <NavLink
          to="/"
          className="text-white bg-linkedinBlue font-bold text-[18px] sm:text-[24px] px-1 sm:px-2 rounded-md"
        >
          ur
        </NavLink>

        <div className="flex-row hidden md:flex items-center gap-2.5 mx-2.5">
          {NavItems.map((item) => {
            if (
              !user &&
              (item.label === "Connection" ||
                item.label === "Home" ||
                item.label === "Messaging")
            ) {
              return <></>;
            }
            return (
              <NavLink
                key={item.label}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "w-[60px] group flex py-2 flex-col items-center gap-1 h-full text-[#00000099] hover:text-[#000000e6]",
                    isActive && "text-[#000000e6] border-b-[2px] border-black"
                  )
                }
              >
                {item.icon}
                <span className="text-xs">{item.label}</span>
              </NavLink>
            );
          })}
          <Separator orientation="vertical" className="h-[40px] w-[2px] mx-3" />
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex px-0 flex-col items-center h-full py-0 text-[#00000099] hover:text-[#000000e6] justify-between  "
                >
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={user?.profilePhotoPath || userTemplate} />

                    <AvatarFallback>
                      {user.username.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex text-xs flex-row justify-center items-center gap-[1px]">
                    Me
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                      user-supported-dps="16x16"
                      fill="currentColor"
                      focusable="false"
                    >
                      <path d="M8 11L3 6h10z" fillRule="evenodd"></path>
                    </svg>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <NavLink to={`/profile/${user.id}`}>View Profile</NavLink>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-3">
              <NavLink
                to="/login"
                className="text-linkedinBlue border border-linkedinBlue px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-100"
              >
                Sign In
              </NavLink>
              <NavLink
                to="/register"
                className="bg-linkedinBlue text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-linkedinBlueHover"
              >
                Join Now
              </NavLink>
            </div>
          )}
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="md:hidden text-[#00000099] border-none outline-none p-0"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="flex flex-col gap-4">
              {NavItems.map((item) => {
                if (
                  !user &&
                  (item.label === "Connection" ||
                    item.label === "Home" ||
                    item.label === "Messaging")
                ) {
                  return <></>;
                }
                return (
                  <NavLink
                    onClick={() => setOpen(false)}
                    key={item.label}
                    to={item.href}
                    className="w-full justify-start py-2 text-[#00000099] flex flex-row items-center gap-5 hover:text-[#000000e6]"
                  >
                    {item.icon}
                    {item.label}
                  </NavLink>
                );
              })}
              {user && (
                <>
                  <NavLink
                    onClick={() => setOpen(false)}
                    to={`/profile/${user.id}`}
                    className="w-full justify-start flex flex-row items-center gap-5 text-[#00000099] hover:text-[#000000e6]"
                  >
                    <Avatar className="h-6 w-6">
                      <AvatarImage
                        src={user?.profilePhotoPath || userTemplate}
                      />

                      <AvatarFallback>
                        {user.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    View Profile
                  </NavLink>
                  <Button
                    onClick={handleLogout}
                    className="text-white mt-5 text-center px-4 py-2 text-md bg-linkedinBlue hover:bg-linkedinBlueHover transition rounded-full font-medium"
                  >
                    Logout
                  </Button>
                </>
              )}
              {!user && (
                <>
                  <NavLink
                    onClick={() => setOpen(false)}
                    to="/login"
                    className="text-linkedinBlue text-center border border-linkedinBlue px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-100"
                  >
                    Sign In
                  </NavLink>
                  <NavLink
                    onClick={() => setOpen(false)}
                    to="/register"
                    className="bg-linkedinBlue text-center text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-linkedinBlueHover"
                  >
                    Join Now
                  </NavLink>
                </>
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
